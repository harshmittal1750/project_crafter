const { spawn } = require("child_process");

/**
 * Execute a command and return a promise
 */
function executeCommand(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    console.log(`⏳ Running: ${command} ${args.join(" ")}`);

    const process = spawn(command, args, {
      stdio: "inherit",
      shell: true,
      ...options,
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve(code);
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });

    process.on("error", (error) => {
      reject(error);
    });
  });
}

/**
 * Create Next.js project
 */
async function createNextJSProject(projectName) {
  console.log(`📦 Step 1/3: Creating Next.js application...`);
  console.log(`   This may take a few minutes...\n`);

  try {
    await executeCommand("npx", ["create-next-app@latest", projectName]);
    console.log(`\n✅ Step 1/3: Next.js project created successfully!`);
    console.log(`📁 Project location: ./${projectName}`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to create Next.js project`);
    console.error(`💡 This might be due to:`);
    console.error(`   • Network connectivity issues`);
    console.error(`   • Project name already exists`);
    console.error(`   • Insufficient permissions`);
    console.error(`   • Node.js/npm version compatibility`);
    console.error(`\n🔧 Please try again or check the error messages above.`);
    throw error;
  }
}

/**
 * Create React project
 */
async function createReactProject(projectName) {
  console.log(`📦 Step 1/3: Creating React application...`);
  console.log(`   This may take a few minutes...\n`);

  try {
    await executeCommand("npx", ["create-react-app@latest", projectName]);
    console.log(`\n✅ Step 1/3: React project created successfully!`);
    console.log(`📁 Project location: ./${projectName}`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to create React project`);
    console.error(`💡 This might be due to:`);
    console.error(`   • Network connectivity issues`);
    console.error(`   • Project name already exists`);
    console.error(`   • Insufficient permissions`);
    console.error(`   • Node.js/npm version compatibility`);
    console.error(`\n🔧 Please try again or check the error messages above.`);
    throw error;
  }
}

/**
 * Install Tailwind CSS packages
 */
async function installTailwindCSS(projectName, framework) {
  console.log(`\n🎨 Step 2/3: Installing Tailwind CSS...`);

  const installArgs =
    framework === "Next.js"
      ? ["install", "-D", "tailwindcss", "postcss", "autoprefixer"]
      : ["install", "-D", "tailwindcss"];

  console.log(`   Installing in ./${projectName}...`);

  try {
    await executeCommand("npm", installArgs, { cwd: `./${projectName}` });
    console.log(`\n✅ Tailwind CSS packages installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Error installing Tailwind CSS: ${error.message}`);
    console.error(`\n💡 Possible solutions:`);
    console.error(`   • Check your internet connection`);
    console.error(`   • Ensure you're in the correct directory`);
    console.error(
      `   • Try running: cd ${projectName} && npm install -D tailwindcss`
    );
    throw error;
  }
}

/**
 * Initialize Tailwind CSS configuration
 */
async function initializeTailwindCSS(projectName, framework) {
  console.log(`\n🔧 Initializing Tailwind configuration...`);

  const initArgs =
    framework === "Next.js"
      ? ["tailwindcss", "init", "-p"]
      : ["tailwindcss", "init"];

  try {
    await executeCommand("npx", initArgs, { cwd: `./${projectName}` });
    console.log(`\n✅ Tailwind configuration initialized!`);
    return true;
  } catch (error) {
    console.error(
      `\n❌ Failed to initialize Tailwind config: ${error.message}`
    );
    throw error;
  }
}

/**
 * Install NextAuth.js
 */
async function installNextAuth(projectName) {
  console.log(`\n📦 Installing NextAuth.js for Next.js...`);

  try {
    await executeCommand("npm", ["install", "next-auth"], {
      cwd: `./${projectName}`,
    });
    console.log(`\n✅ NextAuth.js installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install NextAuth.js: ${error.message}`);
    throw error;
  }
}

/**
 * Install RainbowKit and dependencies
 */
async function installRainbowKit(projectName) {
  console.log(`\n📦 Installing RainbowKit for Next.js...`);

  const packages = [
    "install",
    "@rainbow-me/rainbowkit",
    "wagmi",
    "viem@2.x",
    "@tanstack/react-query",
  ];

  try {
    await executeCommand("npm", packages, { cwd: `./${projectName}` });
    console.log(`\n✅ RainbowKit and dependencies installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install RainbowKit: ${error.message}`);
    throw error;
  }
}

/**
 * Install Material UI
 */
async function installMaterialUI(projectName) {
  console.log(`\n📦 Installing Material UI...`);

  const packages = [
    "install",
    "@mui/material",
    "@emotion/react",
    "@emotion/styled",
    "@mui/icons-material",
  ];

  try {
    await executeCommand("npm", packages, { cwd: `./${projectName}` });
    console.log(`\n✅ Material UI installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Material UI: ${error.message}`);
    throw error;
  }
}

/**
 * Install Chakra UI
 */
async function installChakraUI(projectName) {
  console.log(`\n📦 Installing Chakra UI...`);

  const packages = [
    "install",
    "@chakra-ui/react",
    "@emotion/react",
    "@emotion/styled",
    "framer-motion",
  ];

  try {
    await executeCommand("npm", packages, { cwd: `./${projectName}` });
    console.log(`\n✅ Chakra UI installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Chakra UI: ${error.message}`);
    throw error;
  }
}

/**
 * Install Shadcn/ui
 */
async function installShadcnUI(projectName) {
  console.log(`\n📦 Installing Shadcn/ui...`);

  try {
    // Install required dependencies first
    await executeCommand(
      "npm",
      ["install", "class-variance-authority", "clsx", "tailwind-merge"],
      {
        cwd: `./${projectName}`,
      }
    );

    console.log(`\n🔧 Initializing Shadcn/ui...`);
    console.log(`💡 This will configure Shadcn/ui with default settings:`);
    console.log(`   • TypeScript: Yes (recommended)`);
    console.log(`   • Style: Default`);
    console.log(`   • Base color: Slate`);
    console.log(`   • CSS variables: Yes`);

    // Initialize shadcn/ui with default settings
    await executeCommand("npx", ["shadcn-ui@latest", "init", "-d"], {
      cwd: `./${projectName}`,
    });

    console.log(`\n✅ Shadcn/ui installed successfully!`);
    console.log(`\n💡 Next steps:`);
    console.log(`   • Add components: npx shadcn-ui@latest add button`);
    console.log(
      `   • Browse components: https://ui.shadcn.com/docs/components`
    );
    console.log(`   • Customize theme: Edit your CSS variables in globals.css`);

    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Shadcn/ui: ${error.message}`);
    console.log(`\n🔧 Manual installation steps:`);
    console.log(`   1. cd ${projectName}`);
    console.log(`   2. npx shadcn-ui@latest init`);
    console.log(`   3. Follow the interactive prompts`);
    throw error;
  }
}

/**
 * Install Ethers.js
 */
async function installEthers(projectName) {
  console.log(`\n📦 Installing Ethers.js...`);

  try {
    await executeCommand("npm", ["install", "ethers"], {
      cwd: `./${projectName}`,
    });
    console.log(`\n✅ Ethers.js installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Ethers.js: ${error.message}`);
    throw error;
  }
}

/**
 * Install Wagmi (standalone)
 */
async function installWagmi(projectName) {
  console.log(`\n📦 Installing Wagmi...`);

  const packages = ["install", "wagmi", "viem", "@tanstack/react-query"];

  try {
    await executeCommand("npm", packages, { cwd: `./${projectName}` });
    console.log(`\n✅ Wagmi installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Wagmi: ${error.message}`);
    throw error;
  }
}

/**
 * Install Viem (standalone)
 */
async function installViem(projectName) {
  console.log(`\n📦 Installing Viem...`);

  try {
    await executeCommand("npm", ["install", "viem"], {
      cwd: `./${projectName}`,
    });
    console.log(`\n✅ Viem installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Viem: ${error.message}`);
    throw error;
  }
}

/**
 * Install Web3.js
 */
async function installWeb3JS(projectName) {
  console.log(`\n📦 Installing Web3.js...`);

  try {
    await executeCommand("npm", ["install", "web3"], {
      cwd: `./${projectName}`,
    });
    console.log(`\n✅ Web3.js installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install Web3.js: ${error.message}`);
    throw error;
  }
}

/**
 * Install SIWE (Sign-In with Ethereum)
 */
async function installSIWE(projectName) {
  console.log(`\n📦 Installing Sign-In with Ethereum (SIWE)...`);

  const packages = ["install", "siwe", "ethers"];

  try {
    await executeCommand("npm", packages, { cwd: `./${projectName}` });
    console.log(`\n✅ SIWE installed successfully!`);
    return true;
  } catch (error) {
    console.error(`\n❌ Failed to install SIWE: ${error.message}`);
    throw error;
  }
}

module.exports = {
  executeCommand,
  createNextJSProject,
  createReactProject,
  installTailwindCSS,
  initializeTailwindCSS,
  installNextAuth,
  installRainbowKit,
  installMaterialUI,
  installChakraUI,
  installShadcnUI,
  installEthers,
  installWagmi,
  installViem,
  installWeb3JS,
  installSIWE,
};
