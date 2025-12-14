# How to Deploy to Vercel

## Option 1: Vercel CLI (Quickest)

1.  **Install Vercel CLI**:
    ```bash
    npm i -g vercel
    ```

2.  **Login**:
    ```bash
    vercel login
    ```

3.  **Deploy**:
    Run this command in your project folder:
    ```bash
    vercel
    ```
    - Follow the prompts (Keep hitting "Enter" to accept defaults).

4.  **Production Deploy**:
    ```bash
    vercel --prod
    ```

## Option 2: via GitHub (Recommended)

1.  **Initialize Git**:
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  **Push to GitHub**: Create a new repository on GitHub and push your code there.
3.  **Connect to Vercel**:
    - Go to [vercel.com](https://vercel.com) and log in.
    - Click "Add New..." -> "Project".
    - Import your GitHub repository.
    - Click "Deploy".
