# Security Policy

## Supported Versions

The **Campgrounds** project is currently maintained as an educational full-stack web application. Security fixes will be applied to the actively maintained version.

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

If you discover a security vulnerability in the Campgrounds project, please report it responsibly rather than publicly disclosing it.

### How to Report

Please report security issues through the project's GitHub repository by contacting the repository owner or using GitHub's private vulnerability reporting feature, if enabled.

When reporting a vulnerability, please include:

* A clear description of the vulnerability.
* Steps to reproduce the issue.
* The affected feature or component.
* The potential impact.
* Any relevant screenshots, logs, or proof-of-concept code.
* A suggested fix, if available.

### What to Expect

After receiving a vulnerability report:

1. The report will be reviewed and investigated.
2. Additional information may be requested if necessary.
3. The vulnerability will be assessed for severity and impact.
4. Confirmed issues will be fixed in a future release.
5. Security-related updates will be documented when appropriate.

Please allow reasonable time for the issue to be investigated and resolved before publicly disclosing the vulnerability.

## Security Best Practices

When running Campgrounds locally or in production:

* Keep Node.js and project dependencies up to date.
* Store sensitive credentials in environment variables.
* Never commit `.env` files or API keys to GitHub.
* Use strong session secrets.
* Use a secure MongoDB connection.
* Keep Cloudinary credentials private.
* Enable HTTPS when deploying the application.
* Regularly review and update dependencies.

## Scope

This security policy applies to the **Campgrounds** application and its source code. Third-party services such as MongoDB, Cloudinary, and hosting providers may have their own security policies and reporting procedures.

## Disclaimer

Campgrounds is primarily an educational project. It should be properly reviewed, configured, and secured before being used in a production environment.

