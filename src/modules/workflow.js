const prompts = require("./prompts");
const commands = require("./commands");
const configurators = require("./configurators");
const templates = require("./templates");

/**
 * Handle Tailwind CSS setup
 */
async function handleTailwindSetup(projectName, framework) {
  try {
    const addTailwind = await prompts.promptTailwindCSS();

    if (addTailwind) {
      // Install Tailwind packages
      await commands.installTailwindCSS(projectName, framework);

      // Initialize Tailwind configuration
      await commands.initializeTailwindCSS(projectName, framework);

      // Configure files based on framework
      if (framework === "Next.js") {
        console.log(`\n⚙️  Configuring Tailwind for Next.js...`);
        configurators.configureNextJSTailwind(projectName);
      } else if (framework === "React") {
        console.log(`\n⚙️  Configuring Tailwind for React...`);
        configurators.configureReactTailwind(projectName);
      }

      console.log(`\n🎉 Tailwind CSS setup complete for ${projectName}!`);
      console.log(`\nYou can now use Tailwind CSS classes in your components!`);
    } else {
      console.log(`\n📝 Step 2/3: Skipping Tailwind CSS installation.`);
    }

    // Continue to authentication setup
    console.log(`\n📦 Step 3/3: Authentication Configuration`);
    await handleAuthenticationSetup(projectName, framework);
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
      throw authError;
    }
  }
}

/**
 * Handle authentication setup
 */
async function handleAuthenticationSetup(projectName, framework) {
  try {
    const authType = await prompts.promptAuthentication();
    console.log(`\n🔐 Selected authentication type: ${authType}`);

    if (authType === "Web2") {
      console.log(`\n🔐 Step 3/3: Setting up Web2 authentication...`);

      if (framework === "Next.js") {
        // Install NextAuth.js
        await commands.installNextAuth(projectName);

        // Set up NextAuth configuration
        console.log(`\n⚙️  Configuring NextAuth.js for Next.js...`);
        configurators.setupNextAuthJS(projectName);

        // Continue to additional libraries for Next.js Web2
        console.log(`\n📦 Step 4/4: Additional Libraries`);
        const selectedLibraries = await prompts.promptAdditionalLibraries();
        await handleAdditionalLibraries(
          projectName,
          framework,
          selectedLibraries
        );

        console.log(`\n🎉 NextAuth.js setup complete for ${projectName}!`);
        console.log(`\n💡 Next steps:`);
        console.log(`  - Copy .env.example to .env.local`);
        console.log(`  - Set up OAuth applications with GitHub/Google`);
        console.log(`  - Add your OAuth credentials to .env.local`);
        console.log(`  - Generate a NEXTAUTH_SECRET for production`);
        console.log(`  - Test the authentication flow`);
      } else if (framework === "React") {
        console.log(
          `\n📝 Web2 authentication setup for React will be implemented here`
        );
        console.log("Popular Web2 auth options for React:");
        console.log("  - Firebase Auth");
        console.log("  - Auth0");
        console.log("  - Supabase Auth");
        console.log("  - AWS Cognito");

        // Continue to additional libraries for React Web2
        console.log(`\n📦 Step 4/4: Additional Libraries`);
        const selectedLibraries = await prompts.promptAdditionalLibraries();
        await handleAdditionalLibraries(
          projectName,
          framework,
          selectedLibraries
        );

        // Show completion message for React Web2
        showReactCompletionMessage(projectName, authType);
      }
    } else if (authType === "Web3") {
      console.log(`\n🔐 Step 3/3: Setting up Web3 authentication...`);

      if (framework === "Next.js") {
        // Install RainbowKit and dependencies
        await commands.installRainbowKit(projectName);

        // Set up Web3 providers
        console.log(`\n⚙️  Configuring Web3 providers in Next.js...`);
        configurators.setupNextJSWeb3Providers(projectName);

        console.log(`\n🎉 Web3 setup complete for ${projectName}!`);
        console.log(`\n💡 Next steps:`);
        console.log(
          `  - Get your Project ID from https://cloud.walletconnect.com`
        );
        console.log(`  - Update the projectId in your wagmi config file`);
        console.log(`  - Add wallet connection components to your pages`);
        console.log(`  - Test the wallet connection functionality`);

        // Continue to additional libraries for Next.js Web3
        console.log(`\n📦 Step 4/4: Additional Libraries`);
        const selectedLibrariesWeb3 = await prompts.promptAdditionalLibraries();
        await handleAdditionalLibraries(
          projectName,
          framework,
          selectedLibrariesWeb3
        );
      } else if (framework === "React") {
        console.log(
          `\n📝 Web3 authentication setup for React will be implemented here`
        );
        console.log("Popular Web3 options for React:");
        console.log("  - WalletConnect");
        console.log("  - MetaMask");
        console.log("  - Web3Modal");
        console.log("  - RainbowKit");

        // Continue to additional libraries for React Web3
        console.log(`\n📦 Step 4/4: Additional Libraries`);
        const selectedLibrariesReactWeb3 =
          await prompts.promptAdditionalLibraries();
        await handleAdditionalLibraries(
          projectName,
          framework,
          selectedLibrariesReactWeb3
        );

        // Show completion message for React Web3
        showReactCompletionMessage(projectName, authType);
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
    throw error;
  }
}

/**
 * Handle additional libraries installation
 */
async function handleAdditionalLibraries(
  projectName,
  framework,
  selectedLibraries
) {
  if (selectedLibraries.length === 0) {
    console.log(`\n📝 No additional libraries selected.`);
    return;
  }

  console.log(`\n🔧 Step 4/4: Installing additional libraries...`);
  console.log(`Selected: ${selectedLibraries.join(", ")}`);

  let hasTwitterAuth = false;

  for (const library of selectedLibraries) {
    try {
      switch (library) {
        case "mui":
          await commands.installMaterialUI(projectName);

          // Set up Material UI providers
          console.log(`\n⚙️  Configuring Material UI ThemeProvider...`);
          if (framework === "Next.js") {
            configurators.setupNextJSMaterialUI(projectName);
          } else if (framework === "React") {
            configurators.setupReactMaterialUI(projectName);
          }

          console.log(`\n💡 Material UI setup complete!`);
          console.log(`   • ThemeProvider configured with default theme`);
          console.log(`   • CssBaseline included for consistent styling`);
          console.log(`   • Customize theme in theme.js file`);
          break;

        case "chakra":
          await commands.installChakraUI(projectName);

          // Set up Chakra UI providers
          console.log(`\n⚙️  Configuring Chakra UI ChakraProvider...`);
          if (framework === "Next.js") {
            configurators.setupNextJSChakraUI(projectName);
          } else if (framework === "React") {
            configurators.setupReactChakraUI(projectName);
          }

          console.log(`\n💡 Chakra UI setup complete!`);
          console.log(`   • ChakraProvider configured`);
          console.log(`   • Ready to use Chakra UI components`);
          console.log(
            `   • Customize theme: https://chakra-ui.com/docs/theming/customize-theme`
          );
          break;

        case "shadcn":
          if (framework === "Next.js") {
            await commands.installShadcnUI(projectName);
          } else {
            console.log(
              `\n⚠️  Shadcn/ui is primarily designed for Next.js projects.`
            );
            console.log(
              `   For React projects, consider using Material UI or Chakra UI instead.`
            );
          }
          break;
        case "twitter-auth":
          if (framework === "Next.js") {
            hasTwitterAuth = true;
            console.log(
              `\n📝 Twitter Auth will be configured with NextAuth.js...`
            );
          } else {
            console.log(
              `\n⚠️  Twitter Auth setup is currently only available for Next.js projects.`
            );
          }
          break;
        case "siwe":
          await commands.installSIWE(projectName);
          break;
        case "ethers":
          await commands.installEthers(projectName);
          break;
        case "wagmi":
          await commands.installWagmi(projectName);
          break;
        case "viem":
          await commands.installViem(projectName);
          break;
        case "web3js":
          await commands.installWeb3JS(projectName);
          break;
        default:
          console.log(`\n⚠️  Unknown library: ${library}`);
      }
    } catch (error) {
      console.error(`\n❌ Failed to install ${library}: ${error.message}`);
      console.log(`   Continuing with remaining libraries...`);
    }
  }

  // Handle Twitter Auth configuration if selected
  if (hasTwitterAuth) {
    try {
      console.log(`\n⚙️  Configuring Twitter authentication...`);
      await configureTwitterAuth(projectName);
    } catch (error) {
      console.error(`\n❌ Failed to configure Twitter Auth: ${error.message}`);
    }
  }

  console.log(`\n🎉 Additional libraries installation complete!`);
}

/**
 * Configure Twitter authentication
 */
async function configureTwitterAuth(projectName) {
  const projectPath = `./${projectName}`;
  const fs = require("fs");
  const path = require("path");

  try {
    // Update NextAuth API route to include Twitter
    const nextAuthRoute = path.join(
      projectPath,
      "pages/api/auth/[...nextauth].js"
    );
    if (fs.existsSync(nextAuthRoute)) {
      fs.writeFileSync(
        nextAuthRoute,
        templates.getNextAuthAPIRouteWithTwitter()
      );
      console.log(`✅ Updated NextAuth API route with Twitter provider`);
    }

    // Update .env.example with Twitter variables
    const envExamplePath = path.join(projectPath, ".env.example");
    if (fs.existsSync(envExamplePath)) {
      fs.writeFileSync(
        envExamplePath,
        templates.getNextAuthEnvTemplateWithTwitter()
      );
      console.log(`✅ Updated .env.example with Twitter OAuth variables`);
    }

    console.log(`\n💡 Twitter Auth setup complete!`);
    console.log(`   Next steps:`);
    console.log(`   - Create a Twitter App at https://developer.twitter.com/`);
    console.log(`   - Add your Twitter credentials to .env.local`);
    console.log(`   - Enable OAuth 2.0 in your Twitter App settings`);
  } catch (error) {
    console.error(`❌ Error configuring Twitter Auth: ${error.message}`);
    throw error;
  }
}

/**
 * Show completion message for React projects
 */
function showReactCompletionMessage(projectName, authType) {
  console.log(`\n🎉 Project setup complete for ${projectName}!`);
  console.log(`\nTo get started:`);
  console.log(`  cd ${projectName}`);
  console.log(`  npm start`);

  if (authType === "Web2") {
    console.log(`\n💡 Next steps for Web2 authentication:`);
    console.log(`  - Choose an authentication provider`);
    console.log(`  - Install the required packages`);
    console.log(`  - Set up authentication components`);
  } else if (authType === "Web3") {
    console.log(`\n💡 Next steps for Web3 authentication:`);
    console.log(`  - Install web3 libraries (ethers.js, wagmi, etc.)`);
    console.log(`  - Set up wallet connection components`);
    console.log(`  - Configure blockchain network settings`);
  }
}

/**
 * Main project creation workflow
 */
async function createProject(projectName) {
  try {
    console.log(`\n🚀 Welcome to Project Crafter!`);
    console.log(`📝 Project name: ${projectName}`);

    // Step 1: Framework selection
    const framework = await prompts.promptFramework();

    console.log(`\n🎯 Selected framework: ${framework}`);
    console.log(`\n📋 Project Setup Process:`);
    console.log(`   1️⃣  Create ${framework} project`);
    console.log(`   2️⃣  Configure CSS library (optional)`);
    console.log(`   3️⃣  Set up authentication`);
    console.log(`   4️⃣  Install additional libraries (optional)`);
    console.log(`\n🔧 Starting project creation...\n`);

    // Step 2: Create framework project
    if (framework === "Next.js") {
      await commands.createNextJSProject(projectName);
    } else if (framework === "React") {
      await commands.createReactProject(projectName);
    }

    // Step 3: Handle Tailwind CSS setup and authentication
    console.log(`\n📦 Step 2/3: CSS Library Configuration`);
    await handleTailwindSetup(projectName, framework);
  } catch (error) {
    console.error(`\n❌ Project creation failed: ${error.message}`);

    if (error.message.includes("Command failed")) {
      console.error(`\n💡 Possible solutions:`);
      console.error(`   • Check your internet connection`);
      console.error(`   • Ensure Node.js and npm are properly installed`);
      console.error(`   • Verify the project name doesn't already exist`);
      console.error(`   • Try running the commands manually`);
    }

    console.error(`\n🔧 Please resolve the issues and try again.`);
    process.exit(1);
  }
}

module.exports = {
  createProject,
  handleTailwindSetup,
  handleAuthenticationSetup,
  handleAdditionalLibraries,
};
