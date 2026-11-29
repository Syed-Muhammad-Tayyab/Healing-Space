# 🔐 Security Policy

If you find a vulnerability, please **don't open a public issue**. Contact **Syed Muhammad Tayyab** through [GitHub](https://github.com/Syed-Muhammad-Tayyab) with steps to reproduce.

Built-in protections: bcrypt password hashing, JWT bearer tokens, role-based route guards (`protect` + `restrictTo`), admin/counselor registration limited to allow-listed emails, and anonymised community posts (author IDs never leave the API).

> Healing Space handles sensitive wellbeing conversations. Never log chat content, and keep `GROQ_API_KEY` and `JWT_SECRET` out of the repo.
