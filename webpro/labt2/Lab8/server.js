import express from "express";
import path from "node:path";
import nodemailer from "nodemailer";
import { randomInt, randomBytes } from "node:crypto";
import cookieParser from "cookie-parser";
import session from "express-session";

const user = {
	name: "Sattawat",
	password: "123456789abc",
	email: "boontem.sprite07@gmail.com"
};

const transporter = nodemailer.createTransport({
	host: "smtp.gmail.com",
	port: 465,
	secure: true,
	auth: {
		user: process.env.SMTP_USER,
		pass: process.env.SMTP_PASS,
	},
});

const pendingLogins = new Map();

try {
	await transporter.verify();
	console.log("SMTP ready to send emails");
} catch (error) {
	console.error("SMTP connection failed:", error.code, error.message);
}

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());

app.use(session({
	secret: process.env.SESSION_SECRET,
	resave: false,
	saveUninitialized: false,
	cookie: {
		httpOnly: true,
		sameSite: "lax",
	},
}));

app.get("/login", (req, res) => {
	res.sendFile(path.join(import.meta.dirname, "front", "index.html"));
});

app.post("/login", async (req, res) => {
	const { username, email, password } = req.body ?? {};
	console.log("Information received");

	if (username !== user.name || email !== user.email || password !== user.password)
		return res.status(401).send("Login failed");

	const otp = String(randomInt(0, 1_000_000)).padStart(6, "0");
	const reference = randomBytes(2).toString("hex").toUpperCase();
	const challengeId = randomBytes(32).toString("hex");
	try {
		await transporter.sendMail({
			from: process.env.SMTP_USER,
			to: user.email,
			subject: "Your login verification code",
			text: `Your verification code is ${otp}.\nReference: ${reference}`,
		});
		console.log("OTP sent successfully");
	} catch (error) {
		console.error("Failed to send OTP:", error.code, error.message);
		return res.status(502).send("Could not send the verification code. Please try again");
	}
	const ttlMs = 5 * 60 * 1000;
	pendingLogins.set(challengeId, {
		otp,
		reference,
		expiresAt: Date.now() + ttlMs,
		attempts: 0,
	});

	res.cookie("otp_challenge", challengeId, {
		httpOnly: true,
		sameSite: "lax",
		maxAge: ttlMs,
	});

	return res.redirect(303, "/otp");
});

app.get("/otp", (req, res) => {
	const challengeId = req.cookies.otp_challenge;
	const pendingLogin = pendingLogins.get(challengeId);

	if (!pendingLogin || Date.now() >= pendingLogin.expiresAt) {
		pendingLogins.delete(challengeId);
		res.clearCookie("otp_challenge", { httpOnly: true, sameSite: "lax" });
		return res.redirect(303, "/login");
	}
	console.log("Found pending login");
	return res.sendFile(path.join(import.meta.dirname, "front", "otp.html"));
});

app.post("/otp", (req, res) => {
	const enteredOtp = req.body?.otp;
	const challengeId = req.cookies.otp_challenge;
	const pendingLogin = pendingLogins.get(challengeId);

	if (typeof enteredOtp !== "string" || !/^[0-9]{6}$/.test(enteredOtp)) {
		return res.status(400).send("Please enter a six-digit code");
	}
	if (enteredOtp !== pendingLogin.otp) {
		pendingLogin.attempts += 1;
		if (pendingLogin.attempts >= 5) {
			pendingLogins.delete(challengeId)
			return res.status(400).send("Please log in again");
		} else {
			return res.sendFile(path.join(import.meta.dirname, "front", "otp.html"));
		}
	}
	pendingLogins.delete(challengeId);
	res.clearCookie("otp_challenge", { httpOnly: true, sameSite: "lax" });
	return req.session.regenerate((error) => {
		if (error) {
			return res.status(500).send("Could not create a login session");
		}

		req.session.username = user.name;

		return req.session.save((error) => {
			if (error) {
				return res.status(500).send("Could not save the login session");
			}

			return res.redirect(303, "/profile");
		});
	});
});

app.get("/profile", (req, res) => {
	if (!req.session.username) {
		return res.redirect("/login");
	}

	return res.sendFile(
		path.join(import.meta.dirname, "front", "profile.html")
	);
});

app.listen(3000, () => {
	console.log('http://localhost:3000/login');
});