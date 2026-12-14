# Roads to Rome

An interactive, choose-your-path story about Paul's journey in Acts 7–28. The project is a small static website built with HTML, CSS, and plain JavaScript. It has no build step or package dependencies.

## What you need

- A computer running Windows, macOS, or Linux.
- A current version of a web browser, such as Chrome, Firefox, Edge, or Safari.
- Internet access for the external Bible passage and further-reading links. The story itself can be opened without internet access.

You do **not** need to install Node.js, Python, or a code editor just to play the project.

## Option 1: Download and open it (easiest)

1. On the GitHub project page, select the green **Code** button, then **Download ZIP**.
2. When the download finishes, open the ZIP file and choose **Extract All** (Windows), or double-click it to extract (macOS). On Linux, use the archive manager's **Extract** option.
3. Open the extracted `Religion_Final` project folder. Make sure you can see `index.html`, `letters.html`, `styles.css`, `game.js`, and the `assets` folder together.
4. Double-click `index.html`. If your computer asks which app to use, choose your web browser.
5. The Roads to Rome story should appear. Choose the story options to continue; use **Previous** to go back, **Start over** to restart, and **Paul's letters** in the top navigation to open the companion page.

Keep the files together in the same folder. The pages refer to `styles.css`, `game.js`, and images in `assets`, so moving just `index.html` will break parts of the site.

## Option 2: Run it from a local web server

Opening the HTML file directly should work for this project. If your browser behaves differently with local files, a simple local server is another way to view it. No project dependencies are needed; use whichever option below is already available on your computer.

### Python (Windows, macOS, or Linux)

1. Install Python 3 from [python.org](https://www.python.org/downloads/) if it is not already installed. On Windows, enable **Add Python to PATH** in the installer if that option appears.
2. Open a terminal in the project folder. On Windows, open the folder in File Explorer, click the address bar, type `powershell`, and press Enter. On macOS, open Terminal and type `cd ` (including the space), drag the project folder into the Terminal window, and press Enter. On Linux, open a terminal and change directory to the project folder.
3. Start the server by entering:

   ```text
   python -m http.server 8000
   ```

   If that command is not found, try `python3 -m http.server 8000` (macOS/Linux) or `py -m http.server 8000` (Windows).
4. Open your browser and visit [http://localhost:8000](http://localhost:8000).
5. To stop the server, return to the terminal and press **Ctrl+C**.

## Option 3: Get the project with Git

This option is for someone who wants to download the project using Git and may want to update it later.

1. Install Git from [git-scm.com](https://git-scm.com/downloads).
2. Open a terminal (on Windows, Git Bash or PowerShell; on macOS, Terminal) in the folder where you want the project.
3. Run:

   ```text
   git clone https://github.com/dfishy101/Religion_Final.git
   ```

4. Enter the downloaded folder:

   ```text
   cd Religion_Final
   ```

5. Open `index.html` in your browser, or follow the local-server steps above.

## Put it on the web with GitHub Pages

If you want other people to visit the site through a web address, the repository owner can enable GitHub Pages:

1. Sign in to GitHub and open this repository.
2. Select **Settings**, then **Pages** in the left menu.
3. Under **Build and deployment**, choose **Deploy from a branch** as the source.
4. Choose the `main` branch and the `/ (root)` folder, then select **Save**.
5. Wait for GitHub Pages to publish the site. The Pages screen will show its web address; open it and check that the home page and **Paul's letters** link work.

## Project files

- `index.html` — main interactive story and sources section.
- `letters.html` — companion page about Paul's letters.
- `styles.css` — page layout, colors, and responsive styling.
- `game.js` — story scenes, choices, and navigation behavior.
- `assets/` — illustrations used in the story.
- `Text/` — PDF research and source materials included with the project.

## Troubleshooting

- **The page looks unstyled:** Check that `styles.css` is next to `index.html` and that you opened `index.html` from the project folder.
- **Pictures are missing:** Keep the complete `assets` folder in place; do not move or rename its image files.
- **The story does not respond to choices:** Check that `game.js` is next to `index.html`, then reload the page. You can also try the local web-server option.
- **External links do not open:** Check your internet connection. The Bible passages and further-reading links go to external websites.
- **Port 8000 is already in use:** Replace `8000` in the server command with another number, such as `8001`, and visit `http://localhost:8001` instead.
