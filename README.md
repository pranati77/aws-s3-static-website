# AWS S3 Static Website Hosting

## Objective
Create a responsive static web page using HTML, CSS, and JavaScript, manage source code with Git and GitHub, and deploy it as a static website on Amazon S3.

## Technologies & AWS Services Used
- HTML5, CSS3, JavaScript (ES6+)
- Git & GitHub
- Amazon S3 (Static Website Hosting & Bucket Policy)

## Features
- Responsive layout with navigation links and structured sections
- Interactive card theme toggle and client-side verification log list with input trimming

## Local Testing
1. Open `index.html` directly in a web browser, or serve the folder using a local static server (such as VS Code Live Server or `python -m http.server`).
2. Test navigation links, the theme toggle button, and adding items to the log list.

## Deployment on Amazon S3
1. Create a public practice S3 bucket with a globally unique name and disable **Block all public access** for that dedicated bucket only.
2. Enable **Static website hosting** in the bucket's **Properties** tab and set `index.html` as the index document.
3. Add a bucket policy granting public `s3:GetObject` read permission on bucket objects (`arn:aws:s3:::YOUR-BUCKET-NAME/*`).
4. Upload `index.html`, `style.css`, and `script.js` to the bucket root and open the **Bucket website endpoint** URL.

## Limitations & Future Improvements
- Static hosting only serves client-side files; dynamic server logic or database persistence would require additional cloud services.
- Future improvements include adding Amazon CloudFront for HTTPS distribution and automating deployments from GitHub.