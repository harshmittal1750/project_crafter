#!/usr/bin/env node

const { program } = require("commander");
const inquirer = require("inquirer");
const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

// Function to configure Tailwind for Next.js
function configureNextJSTailwind(projectName) {
  const projectPath = `./${projectName}`;

  // Update tailwind.config.js
  const tailwindConfigContent = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;

  // Update global CSS file
  const globalCSSContent = `@tailwind base;
@tailwind components;
@tailwind utilities;`;

  try {
    // Write tailwind.config.js
    fs.writeFileSync(
      path.join(projectPath, "tailwind.config.js"),
      tailwindConfigContent
    );

    // Find and update the global CSS file
    const possibleCSSPaths = [
      path.join(projectPath, "app/globals.css"),
      path.join(projectPath, "styles/globals.css"),
      path.join(projectPath, "src/app/globals.css"),
    ];

    let cssFileUpdated = false;
    for (const cssPath of possibleCSSPaths) {
      if (fs.existsSync(cssPath)) {
        fs.writeFileSync(cssPath, globalCSSContent);
        cssFileUpdated = true;
        console.log(
          `✅ Updated ${path.relative(projectPath, cssPath)} with Tailwind directives`
        );
        break;
      }
    }

    if (!cssFileUpdated) {
      console.log(
        `⚠️  Could not find global CSS file. Please add the following to your main CSS file:`
      );
      console.log(`@tailwind base;`);
      console.log(`@tailwind components;`);
      console.log(`@tailwind utilities;`);
    }

    console.log(`✅ Updated tailwind.config.js with Next.js paths`);
  } catch (error) {
    console.error(`❌ Error configuring Tailwind files: ${error.message}`);
  }
}

// Function to configure Tailwind for React (Create React App)
function configureReactTailwind(projectName) {
  const projectPath = `./${projectName}`;

  // Update tailwind.config.js for React
  const tailwindConfigContent = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;

  // Update src/index.css file
  const indexCSSContent = `@tailwind base;
@tailwind components;
@tailwind utilities;`;

  try {
    // Write tailwind.config.js
    fs.writeFileSync(
      path.join(projectPath, "tailwind.config.js"),
      tailwindConfigContent
    );

    // Update src/index.css
    const indexCSSPath = path.join(projectPath, "src/index.css");

    if (fs.existsSync(indexCSSPath)) {
      fs.writeFileSync(indexCSSPath, indexCSSContent);
      console.log(`✅ Updated src/index.css with Tailwind directives`);
    } else {
      console.log(
        `⚠️  Could not find src/index.css. Please add the following to your main CSS file:`
      );
      console.log(`@tailwind base;`);
      console.log(`@tailwind components;`);
      console.log(`@tailwind utilities;`);
    }

    console.log(`✅ Updated tailwind.config.js with React paths`);
  } catch (error) {
    console.error(`❌ Error configuring Tailwind files: ${error.message}`);
  }
}

// Function to set up Web3 providers in Next.js
function setupNextJSWeb3Providers(projectName) {
  const projectPath = `./${projectName}`;

  // Check for App Router (_app.js) or Pages Router (layout.js)
  const appJSPath = path.join(projectPath, "pages/_app.js");
  const appTSPath = path.join(projectPath, "pages/_app.tsx");
  const layoutJSPath = path.join(projectPath, "app/layout.js");
  const layoutTSPath = path.join(projectPath, "app/layout.tsx");

  let targetFile = null;
  let isTypeScript = false;
  let isAppRouter = false;

  // Determine which file exists and the project structure
  if (fs.existsSync(layoutTSPath)) {
    targetFile = layoutTSPath;
    isTypeScript = true;
    isAppRouter = true;
  } else if (fs.existsSync(layoutJSPath)) {
    targetFile = layoutJSPath;
    isAppRouter = true;
  } else if (fs.existsSync(appTSPath)) {
    targetFile = appTSPath;
    isTypeScript = true;
  } else if (fs.existsSync(appJSPath)) {
    targetFile = appJSPath;
  }

  if (targetFile) {
    try {
      const fileExtension = isTypeScript ? "tsx" : "js";
      const importType = isTypeScript ? "import type " : "";

      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = `'use client'

import './globals.css'
${importType}{ Metadata } from 'next'
import { Inter } from 'next/font/google'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider } from '@rainbow-me/rainbowkit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from './wagmi'

import '@rainbow-me/rainbowkit/styles.css'

const inter = Inter({ subsets: ['latin'] })

const queryClient = new QueryClient()

${
  isTypeScript
    ? `export const metadata: Metadata = {
  title: 'Create Next App',
  description: 'Generated by create next app',
}`
    : ""
}

export default function RootLayout({
  children,
}${isTypeScript ? ": {" : ""} ${isTypeScript ? "children: React.ReactNode" : ""}${isTypeScript ? "}" : ""}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <WagmiProvider config={config}>
          <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>
              {children}
            </RainbowKitProvider>
          </QueryClientProvider>
        </WagmiProvider>
      </body>
    </html>
  )
}`;

        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Web3 providers`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = `import '../styles/globals.css'
${importType}{ AppProps } from 'next/app'
import { WagmiProvider } from 'wagmi'
import { RainbowKitProvider } from '@rainbow-me/rainbowkit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { config } from '../wagmi'

import '@rainbow-me/rainbowkit/styles.css'

const queryClient = new QueryClient()

export default function App({ Component, pageProps }${isTypeScript ? ": AppProps" : ""}) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <Component {...pageProps} />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  )
}`;

        fs.writeFileSync(targetFile, appContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Web3 providers`
        );
      }

      // Create wagmi config file
      const wagmiConfigPath = path.join(
        projectPath,
        isAppRouter ? "app/wagmi.js" : "wagmi.js"
      );
      const wagmiConfigContent = `import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { mainnet, polygon, optimism, arbitrum, base } from 'wagmi/chains'

export const config = getDefaultConfig({
  appName: '${projectName}',
  projectId: 'YOUR_PROJECT_ID', // Get this from https://cloud.walletconnect.com
  chains: [mainnet, polygon, optimism, arbitrum, base],
  ssr: true, // If your dApp uses server side rendering (SSR)
})`;

      fs.writeFileSync(wagmiConfigPath, wagmiConfigContent);
      console.log(
        `✅ Created ${path.relative(projectPath, wagmiConfigPath)} configuration file`
      );
    } catch (error) {
      console.error(`❌ Error setting up Web3 providers: ${error.message}`);
    }
  } else {
    console.log(`⚠️  Could not find _app.js/tsx or layout.js/tsx file.`);
    console.log(
      `Please manually set up the Web3 providers in your main app file.`
    );
  }
}

// Function to set up NextAuth.js for Next.js Web2 authentication
function setupNextAuthJS(projectName) {
  const projectPath = `./${projectName}`;

  try {
    // Create pages/api/auth directory
    const authDir = path.join(projectPath, "pages/api/auth");
    if (!fs.existsSync(authDir)) {
      fs.mkdirSync(authDir, { recursive: true });
    }

    // Create [...nextauth].js API route
    const nextAuthRoute = path.join(authDir, "[...nextauth].js");
    const nextAuthContent = `import NextAuth from 'next-auth'
import GithubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'

export const authOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      return token
    },
    async session({ session, token }) {
      return session
    },
  },
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
    error: '/auth/error',
  },
}

export default NextAuth(authOptions)`;

    fs.writeFileSync(nextAuthRoute, nextAuthContent);
    console.log(
      `✅ Created NextAuth API route: pages/api/auth/[...nextauth].js`
    );

    // Update _app.js or layout.js with SessionProvider
    const appJSPath = path.join(projectPath, "pages/_app.js");
    const appTSPath = path.join(projectPath, "pages/_app.tsx");
    const layoutJSPath = path.join(projectPath, "app/layout.js");
    const layoutTSPath = path.join(projectPath, "app/layout.tsx");

    let targetFile = null;
    let isTypeScript = false;
    let isAppRouter = false;

    // Determine which file exists and the project structure
    if (fs.existsSync(layoutTSPath)) {
      targetFile = layoutTSPath;
      isTypeScript = true;
      isAppRouter = true;
    } else if (fs.existsSync(layoutJSPath)) {
      targetFile = layoutJSPath;
      isAppRouter = true;
    } else if (fs.existsSync(appTSPath)) {
      targetFile = appTSPath;
      isTypeScript = true;
    } else if (fs.existsSync(appJSPath)) {
      targetFile = appJSPath;
    }

    if (targetFile) {
      const importType = isTypeScript ? "import type " : "";

      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = `'use client'

import './globals.css'
${importType}{ Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SessionProvider } from 'next-auth/react'

const inter = Inter({ subsets: ['latin'] })

${
  isTypeScript
    ? `export const metadata: Metadata = {
  title: 'Create Next App',
  description: 'Generated by create next app',
}`
    : ""
}

export default function RootLayout({
  children,
}${isTypeScript ? ": {" : ""} ${isTypeScript ? "children: React.ReactNode" : ""}${isTypeScript ? "}" : ""}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  )
}`;

        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with SessionProvider`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = `import '../styles/globals.css'
${importType}{ AppProps } from 'next/app'
import { SessionProvider } from 'next-auth/react'

export default function App({ 
  Component, 
  pageProps: { session, ...pageProps } 
}${isTypeScript ? ": AppProps" : ""}) {
  return (
    <SessionProvider session={session}>
      <Component {...pageProps} />
    </SessionProvider>
  )
}`;

        fs.writeFileSync(targetFile, appContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with SessionProvider`
        );
      }
    }

    // Create .env.example file
    const envExamplePath = path.join(projectPath, ".env.example");
    const envExampleContent = `# NextAuth.js Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-here

# GitHub OAuth
GITHUB_ID=your-github-client-id
GITHUB_SECRET=your-github-client-secret

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret`;

    fs.writeFileSync(envExamplePath, envExampleContent);
    console.log(`✅ Created .env.example with required environment variables`);

    // Create a basic sign-in page example
    const authPagesDir = path.join(projectPath, "pages/auth");
    if (!fs.existsSync(authPagesDir)) {
      fs.mkdirSync(authPagesDir, { recursive: true });
    }

    const signInPagePath = path.join(authPagesDir, "signin.js");
    const signInPageContent = `import { getProviders, signIn, getSession } from 'next-auth/react'
import { useState } from 'react'

export default function SignIn({ providers }) {
  const [loading, setLoading] = useState(false)

  const handleSignIn = async (providerId) => {
    setLoading(true)
    await signIn(providerId, { callbackUrl: '/' })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <div className="mt-8 space-y-6">
          {Object.values(providers).map((provider) => (
            <div key={provider.name}>
              <button
                onClick={() => handleSignIn(provider.id)}
                disabled={loading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Signing in...' : \`Sign in with \${provider.name}\`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export async function getServerSideProps() {
  const providers = await getProviders()
  return {
    props: { providers },
  }
}`;

    fs.writeFileSync(signInPagePath, signInPageContent);
    console.log(`✅ Created example sign-in page: pages/auth/signin.js`);
  } catch (error) {
    console.error(`❌ Error setting up NextAuth.js: ${error.message}`);
  }
}

// Function to handle authentication setup
async function handleAuthenticationSetup(projectName, framework) {
  try {
    const authAnswer = await inquirer.prompt([
      {
        type: "list",
        name: "authType",
        message: "Which authentication type would you like to use?",
        choices: ["Web2", "Web3"],
        default: "Web2",
      },
    ]);

    console.log(`\n🔐 Selected authentication type: ${authAnswer.authType}`);

    if (authAnswer.authType === "Web2") {
      console.log(`\n🔐 Step 3/3: Setting up Web2 authentication...`);

      if (framework === "Next.js") {
        console.log(`\n📦 Installing NextAuth.js for ${framework}...`);
        console.log(`⏳ Running: npm install next-auth`);

        // Install NextAuth.js
        const installNextAuth = spawn("npm", ["install", "next-auth"], {
          cwd: `./${projectName}`,
          stdio: "inherit",
          shell: true,
        });

        installNextAuth.on("close", (code) => {
          if (code === 0) {
            console.log(`\n✅ NextAuth.js installed successfully!`);

            // Set up NextAuth configuration
            console.log(`\n⚙️  Configuring NextAuth.js for Next.js...`);
            setupNextAuthJS(projectName);

            console.log(`\n🎉 NextAuth.js setup complete for ${projectName}!`);
            console.log(`\n💡 Next steps:`);
            console.log(`  - Copy .env.example to .env.local`);
            console.log(`  - Set up OAuth applications with GitHub/Google`);
            console.log(`  - Add your OAuth credentials to .env.local`);
            console.log(`  - Generate a NEXTAUTH_SECRET for production`);
            console.log(`  - Test the authentication flow`);
          } else {
            console.error(
              `\n❌ Failed to install NextAuth.js. Exit code: ${code}`
            );
          }
        });

        installNextAuth.on("error", (error) => {
          console.error(`\n❌ Error installing NextAuth.js: ${error.message}`);
        });
      } else if (framework === "React") {
        console.log(
          `\n📝 Web2 authentication setup for React will be implemented here`
        );
        console.log("Popular Web2 auth options for React:");
        console.log("  - Firebase Auth");
        console.log("  - Auth0");
        console.log("  - Supabase Auth");
        console.log("  - AWS Cognito");
      }
    } else if (authAnswer.authType === "Web3") {
      console.log(`\n🔐 Step 3/3: Setting up Web3 authentication...`);

      if (framework === "Next.js") {
        console.log(`\n📦 Installing RainbowKit for ${framework}...`);
        console.log(
          `⏳ Running: npm install @rainbow-me/rainbowkit wagmi viem@2.x @tanstack/react-query`
        );

        // Install RainbowKit and its dependencies
        const installWeb3 = spawn(
          "npm",
          [
            "install",
            "@rainbow-me/rainbowkit",
            "wagmi",
            "viem@2.x",
            "@tanstack/react-query",
          ],
          {
            cwd: `./${projectName}`,
            stdio: "inherit",
            shell: true,
          }
        );

        installWeb3.on("close", (code) => {
          if (code === 0) {
            console.log(
              `\n✅ RainbowKit and dependencies installed successfully!`
            );

            // Set up Web3 providers
            console.log(`\n⚙️  Configuring Web3 providers in Next.js...`);
            setupNextJSWeb3Providers(projectName);

            console.log(`\n🎉 Web3 setup complete for ${projectName}!`);
            console.log(`\n💡 Next steps:`);
            console.log(
              `  - Get your Project ID from https://cloud.walletconnect.com`
            );
            console.log(`  - Update the projectId in your wagmi config file`);
            console.log(`  - Add wallet connection components to your pages`);
            console.log(`  - Test the wallet connection functionality`);
          } else {
            console.error(
              `\n❌ Failed to install RainbowKit. Exit code: ${code}`
            );
          }
        });

        installWeb3.on("error", (error) => {
          console.error(`\n❌ Error installing RainbowKit: ${error.message}`);
        });
      } else if (framework === "React") {
        console.log(
          `\n📝 Web3 authentication setup for React will be implemented here`
        );
        console.log("Popular Web3 options for React:");
        console.log("  - WalletConnect");
        console.log("  - MetaMask");
        console.log("  - Web3Modal");
        console.log("  - RainbowKit");
      }
    }

    // Only show completion message for React projects or Web2 React (Next.js Web2/Web3 handle their own completion)
    if (
      (authAnswer.authType === "Web2" && framework === "React") ||
      (authAnswer.authType === "Web3" && framework === "React")
    ) {
      console.log(`\n🎉 Project setup complete for ${projectName}!`);
      console.log(`\nTo get started:`);
      console.log(`  cd ${projectName}`);
      console.log(`  npm start`);

      if (authAnswer.authType === "Web2") {
        console.log(`\n💡 Next steps for Web2 authentication:`);
        console.log(`  - Choose an authentication provider`);
        console.log(`  - Install the required packages`);
        console.log(`  - Set up authentication components`);
      } else if (authAnswer.authType === "Web3") {
        console.log(`\n💡 Next steps for Web3 authentication:`);
        console.log(`  - Install web3 libraries (ethers.js, wagmi, etc.)`);
        console.log(`  - Set up wallet connection components`);
        console.log(`  - Configure blockchain network settings`);
      }
    }
  } catch (error) {
    console.error(`\n❌ Error during authentication setup: ${error.message}`);
    console.error(`\n💡 You can set up authentication manually later.`);
    console.log(`\n📋 Project created successfully!`);
    console.log(`\nTo get started:`);
    console.log(`  cd ${projectName}`);
    if (framework === "Next.js") {
      console.log(`  npm run dev`);
    } else if (framework === "React") {
      console.log(`  npm start`);
    }
    throw error; // Re-throw to be handled by calling function
  }
}

// Function to handle Tailwind CSS setup
async function handleTailwindSetup(projectName, framework) {
  try {
    const tailwindAnswer = await inquirer.prompt([
      {
        type: "list",
        name: "addTailwind",
        message: "Would you like to add Tailwind CSS to your project?",
        choices: ["Yes", "No"],
        default: "No",
      },
    ]);

    if (tailwindAnswer.addTailwind === "Yes") {
      console.log(`\n🎨 Step 2/3: Installing Tailwind CSS...`);

      // Install different packages based on framework
      const installArgs =
        framework === "Next.js"
          ? ["install", "-D", "tailwindcss", "postcss", "autoprefixer"]
          : ["install", "-D", "tailwindcss"];

      console.log(`⏳ Running: npm ${installArgs.join(" ")}`);
      console.log(`   Installing in ./${projectName}...`);

      const installTailwind = spawn("npm", installArgs, {
        cwd: `./${projectName}`,
        stdio: "inherit",
        shell: true,
      });

      installTailwind.on("close", (code) => {
        if (code === 0) {
          console.log(`\n✅ Tailwind CSS packages installed successfully!`);

          // Step 2: Initialize Tailwind config
          console.log(`\n🔧 Initializing Tailwind configuration...`);

          // Use different init commands based on framework
          const initArgs =
            framework === "Next.js"
              ? ["tailwindcss", "init", "-p"]
              : ["tailwindcss", "init"];

          const initTailwind = spawn("npx", initArgs, {
            cwd: `./${projectName}`,
            stdio: "inherit",
            shell: true,
          });

          initTailwind.on("close", async (initCode) => {
            if (initCode === 0) {
              console.log(`\n✅ Tailwind configuration initialized!`);

              // Step 3: Configure files based on framework
              if (framework === "Next.js") {
                console.log(`\n⚙️  Configuring Tailwind for Next.js...`);
                configureNextJSTailwind(projectName);
              } else if (framework === "React") {
                console.log(`\n⚙️  Configuring Tailwind for React...`);
                configureReactTailwind(projectName);
              }

              console.log(
                `\n🎉 Tailwind CSS setup complete for ${projectName}!`
              );
              console.log(
                `\nYou can now use Tailwind CSS classes in your components!`
              );

              // Step 4: Ask about authentication after CSS setup
              await handleAuthenticationSetup(projectName, framework);
            } else {
              console.error(
                `\n❌ Failed to initialize Tailwind config. Exit code: ${initCode}`
              );
            }
          });

          initTailwind.on("error", (error) => {
            console.error(`\n❌ Error initializing Tailwind: ${error.message}`);
          });
        } else {
          console.error(
            `\n❌ Failed to install Tailwind CSS. Exit code: ${code}`
          );
        }
      });

      installTailwind.on("error", async (error) => {
        console.error(`\n❌ Error installing Tailwind CSS: ${error.message}`);
        console.error(`\n💡 Possible solutions:`);
        console.error(`   • Check your internet connection`);
        console.error(`   • Ensure you're in the correct directory`);
        console.error(
          `   • Try running: cd ${projectName} && npm install -D tailwindcss`
        );
        console.log(`\n🔧 Continuing without Tailwind CSS...`);

        try {
          console.log(`\n📦 Step 3/3: Authentication Configuration`);
          await handleAuthenticationSetup(projectName, framework);
        } catch (authError) {
          console.error(
            `\n❌ Error during authentication setup: ${authError.message}`
          );
          console.log(
            `\n📋 Basic project created successfully at: ./${projectName}`
          );
          process.exit(1);
        }
      });
    } else {
      console.log(`\n📝 Step 2/3: Skipping Tailwind CSS installation.`);

      try {
        // Still ask about authentication even if Tailwind is skipped
        console.log(`\n📦 Step 3/3: Authentication Configuration`);
        await handleAuthenticationSetup(projectName, framework);
      } catch (error) {
        console.error(
          `\n❌ Error during authentication setup: ${error.message}`
        );
        console.log(
          `\n📋 Basic project created successfully at: ./${projectName}`
        );
        process.exit(1);
      }
    }
  } catch (error) {
    console.error(`\n❌ Error during Tailwind CSS setup: ${error.message}`);
    console.log(`\n🔧 Continuing with authentication setup...`);

    try {
      console.log(`\n📦 Step 3/3: Authentication Configuration`);
      await handleAuthenticationSetup(projectName, framework);
    } catch (authError) {
      console.error(
        `\n❌ Error during authentication setup: ${authError.message}`
      );
      console.log(
        `\n📋 Basic project created successfully at: ./${projectName}`
      );
      process.exit(1);
    }
  }
}

// Set up the CLI program
program
  .name("project-crafter")
  .description("A CLI tool for crafting projects")
  .version("1.0.0");

// Add a basic command
program
  .command("create")
  .description("Create a new project")
  .action(async () => {
    console.log("Welcome to Project Crafter!");

    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "projectName",
        message: "What is your project name?",
        default: "my-project",
      },
      {
        type: "list",
        name: "projectType",
        message: "What type of project would you like to create?",
        choices: ["Node.js", "React", "Vue.js", "Python", "Other"],
        default: "Node.js",
      },
    ]);

    console.log(
      `\nCreating ${answers.projectType} project: ${answers.projectName}`
    );
    console.log("Project creation functionality will be implemented here!");
  });

// Add framework selection command
program
  .command("framework")
  .description("Select a framework")
  .action(async () => {
    const answer = await inquirer.prompt([
      {
        type: "list",
        name: "framework",
        message: "Which framework would you like to use?",
        choices: ["Next.js", "React"],
      },
    ]);

    console.log(`You selected: ${answer.framework}`);
  });

// Add create-app command that takes project name as argument
program
  .command("create-app <projectName>")
  .description("Create a new app with the specified project name")
  .action(async (projectName) => {
    try {
      console.log(`\n🚀 Welcome to Project Crafter!`);
      console.log(`📝 Project name: ${projectName}`);

      const answer = await inquirer.prompt([
        {
          type: "list",
          name: "framework",
          message: "Which framework would you like to use?",
          choices: ["Next.js", "React"],
        },
      ]);

      console.log(`\n🎯 Selected framework: ${answer.framework}`);
      console.log(`\n📋 Project Setup Process:`);
      console.log(`   1️⃣  Create ${answer.framework} project`);
      console.log(`   2️⃣  Configure CSS library (optional)`);
      console.log(`   3️⃣  Set up authentication`);
      console.log(`\n🔧 Starting project creation...\n`);

      if (answer.framework === "Next.js") {
        console.log(`📦 Step 1/3: Creating Next.js application...`);
        console.log(`⏳ Running: npx create-next-app@latest ${projectName}`);
        console.log(`   This may take a few minutes...\n`);

        // Execute npx create-next-app@latest command
        const createNextApp = spawn(
          "npx",
          ["create-next-app@latest", projectName],
          {
            stdio: "inherit",
            shell: true,
          }
        );

        createNextApp.on("close", async (code) => {
          if (code === 0) {
            console.log(`\n✅ Step 1/3: Next.js project created successfully!`);
            console.log(`📁 Project location: ./${projectName}`);

            try {
              // Ask about Tailwind CSS after successful project creation
              console.log(`\n📦 Step 2/3: CSS Library Configuration`);
              await handleTailwindSetup(projectName, "Next.js");
            } catch (error) {
              console.error(`\n❌ Error during CSS setup: ${error.message}`);
              console.log(`\n🔧 You can manually set up CSS libraries later.`);
              console.log(`\n📋 To get started:`);
              console.log(`   cd ${projectName}`);
              console.log(`   npm run dev`);
              process.exit(1);
            }
          } else {
            console.error(`\n❌ Failed to create Next.js project`);
            console.error(`💡 This might be due to:`);
            console.error(`   • Network connectivity issues`);
            console.error(`   • Project name already exists`);
            console.error(`   • Insufficient permissions`);
            console.error(`   • Node.js/npm version compatibility`);
            console.error(
              `\n🔧 Please try again or check the error messages above.`
            );
            process.exit(1);
          }
        });

        createNextApp.on("error", (error) => {
          console.error(
            `\n❌ Error creating Next.js project: ${error.message}`
          );
          console.error(`\n💡 Possible solutions:`);
          console.error(`   • Check your internet connection`);
          console.error(`   • Ensure Node.js and npm are properly installed`);
          console.error(
            `   • Try running the command manually: npx create-next-app@latest ${projectName}`
          );
          process.exit(1);
        });
      } else if (answer.framework === "React") {
        console.log(`📦 Step 1/3: Creating React application...`);
        console.log(`⏳ Running: npx create-react-app@latest ${projectName}`);
        console.log(`   This may take a few minutes...\n`);

        // Execute npx create-react-app@latest command
        const createReactApp = spawn(
          "npx",
          ["create-react-app@latest", projectName],
          {
            stdio: "inherit",
            shell: true,
          }
        );

        createReactApp.on("close", async (code) => {
          if (code === 0) {
            console.log(`\n✅ Step 1/3: React project created successfully!`);
            console.log(`📁 Project location: ./${projectName}`);

            try {
              // Ask about Tailwind CSS after successful project creation
              console.log(`\n📦 Step 2/3: CSS Library Configuration`);
              await handleTailwindSetup(projectName, "React");
            } catch (error) {
              console.error(`\n❌ Error during CSS setup: ${error.message}`);
              console.log(`\n🔧 You can manually set up CSS libraries later.`);
              console.log(`\n📋 To get started:`);
              console.log(`   cd ${projectName}`);
              console.log(`   npm start`);
              process.exit(1);
            }
          } else {
            console.error(`\n❌ Failed to create React project`);
            console.error(`💡 This might be due to:`);
            console.error(`   • Network connectivity issues`);
            console.error(`   • Project name already exists`);
            console.error(`   • Insufficient permissions`);
            console.error(`   • Node.js/npm version compatibility`);
            console.error(
              `\n🔧 Please try again or check the error messages above.`
            );
            process.exit(1);
          }
        });

        createReactApp.on("error", (error) => {
          console.error(`\n❌ Error creating React project: ${error.message}`);
          console.error(`\n💡 Possible solutions:`);
          console.error(`   • Check your internet connection`);
          console.error(`   • Ensure Node.js and npm are properly installed`);
          console.error(
            `   • Try running the command manually: npx create-react-app@latest ${projectName}`
          );
          process.exit(1);
        });
      }
    } catch (error) {
      console.error(`\n❌ Unexpected error: ${error.message}`);
      console.error(`\n🔧 Please report this issue or try again.`);
      process.exit(1);
    }
  });

// Add a basic info command
program
  .command("info")
  .description("Display information about project-crafter")
  .action(() => {
    console.log("Project Crafter v1.0.0");
    console.log("A CLI tool for crafting projects");
  });

// Parse command line arguments
program.parse();
