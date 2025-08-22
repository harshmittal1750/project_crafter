# 🚀 Project Crafter

A modern CLI tool for creating Next.js and React projects with automatic setup for Tailwind CSS, authentication, and more.

## ✨ Features

- **Framework Support**: Next.js and React project creation
- **Tailwind CSS**: Automatic installation and configuration
- **Authentication**:
  - Web2: NextAuth.js with GitHub/Google OAuth
  - Web3: RainbowKit with wallet connection
- **TypeScript**: Full TypeScript support
- **Production Ready**: Professional configurations and best practices
- **Interactive**: User-friendly prompts and clear feedback
- **Error Handling**: Robust error handling with helpful suggestions

## 📦 Installation

### Global Installation (Recommended)

```bash
npm install -g project-crafter
```

### Local Usage (npx)

```bash
npx project-crafter create-app my-awesome-project
```

## 🚀 Usage

### Create a New Project

```bash
project-crafter create-app <project-name>
```

### Interactive Framework Selection

```bash
project-crafter framework
```

### Get Information

```bash
project-crafter info
```

### Help

```bash
project-crafter --help
```

## 📋 Project Setup Process

When you run `project-crafter create-app <project-name>`, you'll be guided through:

1. **Framework Selection**: Choose between Next.js or React
2. **CSS Library**: Optional Tailwind CSS setup with automatic configuration
3. **Authentication**: Choose between Web2 (NextAuth.js) or Web3 (RainbowKit)

## 🛠️ What Gets Created

### Next.js Projects

- **Base Project**: Latest Next.js with TypeScript support
- **Tailwind CSS**: Configured for both App Router and Pages Router
- **NextAuth.js**: Complete OAuth setup with GitHub/Google providers
- **RainbowKit**: Full Web3 wallet connection setup

### React Projects

- **Base Project**: Latest Create React App
- **Tailwind CSS**: Configured for React projects
- **Authentication**: Guidance for popular React auth solutions

## 📁 Generated Project Structure

### Next.js with NextAuth.js

```
my-project/
├── pages/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth].js
│   └── auth/
│       └── signin.js
├── styles/
│   └── globals.css (with Tailwind)
├── tailwind.config.js
├── .env.example
└── package.json
```

### Next.js with RainbowKit

```
my-project/
├── app/ (or pages/)
│   ├── layout.tsx (with Web3 providers)
│   └── wagmi.js
├── styles/
│   └── globals.css (with Tailwind)
├── tailwind.config.js
└── package.json
```

## 🔧 Configuration Details

### Tailwind CSS

- **Next.js**: Configured for `./pages/**/*`, `./components/**/*`, `./app/**/*`
- **React**: Configured for `./src/**/*`
- Automatic PostCSS setup for Next.js
- CSS directives added to global styles

### NextAuth.js (Web2)

- GitHub and Google OAuth providers pre-configured
- Custom sign-in pages
- Session management
- Environment variables template
- TypeScript support

### RainbowKit (Web3)

- Multiple wallet support (MetaMask, WalletConnect, etc.)
- Multi-chain configuration (Ethereum, Polygon, Optimism, Arbitrum, Base)
- React Query integration
- TypeScript support
- SSR compatibility

## 📚 Next Steps After Creation

### For NextAuth.js Projects

1. Copy `.env.example` to `.env.local`
2. Set up OAuth applications:
   - [GitHub OAuth App](https://github.com/settings/applications/new)
   - [Google OAuth App](https://console.developers.google.com/)
3. Add your OAuth credentials to `.env.local`
4. Generate a `NEXTAUTH_SECRET` for production
5. Test the authentication flow

### For RainbowKit Projects

1. Get your Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)
2. Update the `projectId` in your wagmi config file
3. Add wallet connection components to your pages
4. Test the wallet connection functionality

## 🔍 Requirements

- **Node.js**: >= 16.0.0
- **npm**: >= 8.0.0
- Internet connection for package installation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Issues

If you encounter any issues or have feature requests, please [create an issue](https://github.com/harshmittal1750/project-crafter/issues).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework for Production
- [Create React App](https://create-react-app.dev/) - Set up a modern web app by running one command
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [NextAuth.js](https://next-auth.js.org/) - Authentication for Next.js
- [RainbowKit](https://www.rainbowkit.com/) - The best way to connect a wallet
- [Commander.js](https://github.com/tj/commander.js/) - Node.js command-line interfaces
- [Inquirer.js](https://github.com/SBoudrias/Inquirer.js/) - Interactive command line user interfaces

---

Made with ❤️ by [Harsh Mittal](https://harshmittal.dev)
