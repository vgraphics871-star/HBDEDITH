# Inioluwa's Birthday Celebration

A four-page birthday website made with plain HTML, CSS and JavaScript. There is no build step, package installation or framework. It is ready for GitHub and Vercel's default static deployment.

## Project structure

```text
inioluwa-birthday/
├── index.html       # Welcome page + balloon entrance
├── gallery.html     # Five-photo gallery
├── message.html     # Birthday message
├── finale.html      # Closing celebration
├── styles.css
├── script.js
├── photos/
│   └── .gitkeep     # Add photo1.jpg through photo5.jpg here
└── README.md
```

## 1. Add Inioluwa's photos

1. Open the `photos` folder.
2. Add five pictures and name them exactly:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - `photo4.jpg`
   - `photo5.jpg`
3. Keep the filenames and lowercase `.jpg` extension exactly as shown. If a picture is missing, the gallery shows a graceful placeholder.

## 2. Personalize the website

Open the HTML files in a text editor such as Notepad or Visual Studio Code.

- In `index.html`, find the comments marked `PERSONALIZE` to edit the name shown on the welcome page.
- In `message.html`, find the `PERSONALIZE` comment above the birthday letter and replace the sample wish with your own words.
- You can also edit the short captions below each gallery photo in `gallery.html`.

Save your changes. To preview the website, double-click `index.html` and it will open in your browser. Click the balloon to enter, then use the page navigation to visit all four pages.

## 3. Create a GitHub account and repository

1. Go to [https://github.com](https://github.com) and create an account or sign in.
2. On GitHub, click the **+** icon near the top-right, then choose **New repository**.
3. Enter a repository name, for example `inioluwa-birthday`.
4. Choose **Public** or **Private**. Either works with Vercel.
5. Click **Create repository**. Leave the new repository page open.

## 4. Upload the project to GitHub (beginner-friendly method)

1. On your computer, open the project folder.
2. If you downloaded this project as a ZIP, extract it first.
3. On the empty GitHub repository page, choose **uploading an existing file**.
4. Drag the project files and folders into the upload area. Upload the contents of the `inioluwa-birthday` folder, including the `photos` folder.
5. Scroll down, enter a commit message such as `Add birthday website`, and click **Commit changes**.

Tip: GitHub's browser uploader may not upload an empty folder. The included `.gitkeep` file ensures the `photos` folder is included. Add the five photos before uploading if you can.

## 5. Deploy the GitHub repository on Vercel

1. Visit [https://vercel.com](https://vercel.com) and sign up or sign in. You can continue with your GitHub account.
2. If asked, authorize Vercel to access your GitHub account.
3. From the Vercel dashboard, click **Add New…** then **Project**.
4. Find `inioluwa-birthday` in the repository list and click **Import**.
5. In the configuration screen, leave the framework preset as **Other** (or the default static option).
6. Leave **Build Command** and **Output Directory** empty. There is no build step.
7. Click **Deploy** and wait for Vercel to finish.
8. Vercel will provide a website address ending in `.vercel.app`. Open it to see the live birthday website.

## 6. Make changes later

Whenever you want to change the photos or message:

1. Edit the files on your computer.
2. Upload the changed files to the same GitHub repository (or use GitHub's edit/upload options).
3. Commit the changes.

Vercel is connected to the repository, so it automatically deploys the latest committed version.

## Notes

- The site contains exactly four content pages: Welcome, Gallery, Birthday Message and Closing Celebration. The balloon is an entrance overlay on the Welcome page, not a separate page.
- Use JPG photos with the exact filenames listed above.
- No server, database, build command, npm install or environment variables are required.
