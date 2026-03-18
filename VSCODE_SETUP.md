# 📝 VS Code Setup Guide for MarathiVerse

## Quick Start in VS Code

### Method 1: Using VS Code Tasks (Recommended)

1. **Open the project in VS Code**
   ```
   File → Open Folder → Select the virl folder
   ```

2. **Run the setup task**
   - Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
   - Type "Tasks: Run Task"
   - Select "Setup Database"

3. **Start the development server**
   - Press `Ctrl+Shift+P`
   - Type "Tasks: Run Task"
   - Select "Run Development Server"

4. **Open in browser**
   - Press `F5` to debug, or
   - Open http://localhost:3000

### Method 2: Using Integrated Terminal

1. **Open Terminal in VS Code**
   ```
   Terminal → New Terminal (Ctrl+`)
   ```

2. **Run setup commands**
   ```bash
   npm install
   npm run db:generate
   npm run db:push
   npm run db:seed
   npm run dev
   ```

3. **Open in browser**
   - Click the localhost:3000 link in terminal

### Method 3: Using the Setup Script

1. **Run the setup script**
   ```bash
   .\setup.bat  # Windows PowerShell or CMD
   ```

2. **Server will start automatically**

---

## VS Code Extensions (Recommended)

Install these extensions for the best experience:

### Essential
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **TypeScript Hero** - TypeScript utilities

### Optional
- **Prisma** - Database schema support
- **SQLite Viewer** - View database files
- **Thunder Client** - API testing
- **GitLens** - Git integration

To install:
```
Extensions (Ctrl+Shift+X) → Search → Install
```

---

## VS Code Settings

Create or update `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "tailwindCSS.emmetCompletions": true,
  "files.associations": {
    "*.tsx": "typescriptreact"
  }
}
```

---

## Debugging in VS Code

### Setup Debug Configuration

1. **Create launch configuration**
   - Already created in `.vscode/launch.json`

2. **Start debugging**
   - Press `F5` to start debugging
   - Set breakpoints in your code
   - Inspect variables and call stack

### Debug Workflow

1. Start the dev server: `npm run dev`
2. Press `F5` to attach debugger
3. Open Chrome with remote debugging:
   ```
   chrome.exe --remote-debugging-port=9222
   ```
4. Navigate to http://localhost:3000
5. Set breakpoints and debug!

---

## Database Management

### View Database in VS Code

1. **Install SQLite Viewer extension**
2. **Open database file**
   - Right-click `prisma/dev.db`
   - Select "Open Database"

### Run Database Commands

```bash
# Open Prisma Studio (database GUI)
npm run db:studio

# View database schema
code prisma/schema.prisma

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

---

## Common Tasks

### Start Development
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm run start
```

### Run Linter
```bash
npm run lint
```

### Update Database
```bash
npm run db:push      # Push schema changes
npm run db:generate  # Regenerate Prisma client
```

### View API Endpoints
```bash
# Test with curl
curl http://localhost:3000/api/posts
curl http://localhost:3000/api/hashtags
```

---

## Troubleshooting in VS Code

### Terminal Issues
- **Problem**: Commands not found
- **Solution**: Restart VS Code terminal

### Port Already in Use
- **Problem**: EADDRINUSE
- **Solution**: 
  ```bash
  # Kill process on port 3000
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  
  # Or use different port
  npm run dev -- -p 3001
  ```

### TypeScript Errors
- **Problem**: Red squiggly lines
- **Solution**:
  ```bash
  # Reinstall dependencies
  rm -rf node_modules package-lock.json
  npm install
  
  # Regenerate Prisma
  npm run db:generate
  ```

### ESLint Errors
- **Problem**: Linting errors on save
- **Solution**: 
  - Check Problems panel (Ctrl+Shift+M)
  - Fix errors manually or use quick fix (Ctrl+.)

---

## Keyboard Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Open Command Palette | Ctrl+Shift+P | Cmd+Shift+P |
| Open Terminal | Ctrl+` | Ctrl+` |
| Quick Open File | Ctrl+P | Cmd+P |
| Find in Files | Ctrl+Shift+F | Cmd+Shift+F |
| Format Document | Shift+Alt+F | Shift+Option+F |
| Start Debugging | F5 | F5 |
| Toggle Breakpoint | F9 | F9 |
| Go to Definition | F12 | F12 |

---

## Project Structure Quick Reference

```
marathiverse/
├── .vscode/           # VS Code configuration
├── app/               # Next.js app router pages
│   ├── api/          # API routes
│   ├── profile/      # Profile page
│   └── page.tsx      # Home page
├── components/        # React components
├── lib/              # Utilities and config
├── prisma/           # Database schema
└── .env              # Environment variables
```

---

## Tips for Better Development

1. **Use Emmet for faster JSX**
   ```
   div.container > button.btn → Tab
   ```

2. **Tailwind IntelliSense**
   - Hover over Tailwind classes to see CSS
   - Autocomplete for classes

3. **Multi-cursor editing**
   - Alt+Click to add cursors
   - Ctrl+D to select next occurrence

4. **Command Palette is your friend**
   - Ctrl+Shift+P for everything

5. **Use snippets**
   - Type `rfce` and Tab for React component
   - Create custom snippets in VS Code

---

## Need Help?

- **Documentation**: Check README.md
- **Demo Mode**: Check DEMO_MODE_GUIDE.md
- **Setup Issues**: Check SETUP_GUIDE.md
- **Quick Start**: Run `.\setup.bat`

---

**Happy Coding! 🚀**
