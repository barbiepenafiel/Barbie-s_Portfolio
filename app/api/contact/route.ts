import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value: string) =>
	value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#39;");

export async function POST(request: Request) {
	const smtpUser = process.env.SMTP_USER;
	const smtpPass = process.env.SMTP_PASS;

	if (!smtpUser || !smtpPass) {
		return NextResponse.json(
			{ error: "Server is not configured." },
			{ status: 500 }
		);
	}

	let body: { name?: string; email?: string; message?: string };

	try {
		body = await request.json();
	} catch {
		return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
	}

	const name = typeof body.name === "string" ? body.name.trim() : "";
	const email = typeof body.email === "string" ? body.email.trim() : "";
	const message = typeof body.message === "string" ? body.message.trim() : "";

	if (!name || !email || !message) {
		return NextResponse.json(
			{ error: "Please fill out all fields." },
			{ status: 400 }
		);
	}

	if (!emailRegex.test(email)) {
		return NextResponse.json({ error: "Please use a valid email." }, { status: 400 });
	}

	if (message.length > 2000) {
		return NextResponse.json(
			{ error: "Message is too long." },
			{ status: 400 }
		);
	}

	const toEmail = process.env.CONTACT_TO_EMAIL ?? "barbiepenafiel2019@gmail.com";
	const fromEmail = process.env.CONTACT_FROM_EMAIL ?? smtpUser;

	const transporter = nodemailer.createTransport({
		service: "gmail",
		auth: {
			user: smtpUser,
			pass: smtpPass,
		},
	});

	const html = `
		<h2>New portfolio message</h2>
		<p><strong>Name:</strong> ${escapeHtml(name)}</p>
		<p><strong>Email:</strong> ${escapeHtml(email)}</p>
		<p><strong>Message:</strong></p>
		<p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
	`;

	try {
		await transporter.sendMail({
			from: fromEmail,
			to: toEmail,
			subject: `New portfolio message from ${name}`,
			replyTo: email,
			html,
		});
	} catch {
		return NextResponse.json(
			{ error: "Failed to send message." },
			{ status: 500 }
		);
	}

	return NextResponse.json({ ok: true });
}
