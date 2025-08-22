const inquirer = require("inquirer").default;

/**
 * Prompt for framework selection
 */
async function promptFramework() {
  const answer = await inquirer.prompt([
    {
      type: "list",
      name: "framework",
      message: "Which framework would you like to use?",
      choices: ["Next.js", "React"],
    },
  ]);
  return answer.framework;
}

/**
 * Prompt for Tailwind CSS installation
 */
async function promptTailwindCSS() {
  const answer = await inquirer.prompt([
    {
      type: "list",
      name: "addTailwind",
      message: "Would you like to add Tailwind CSS to your project?",
      choices: ["Yes", "No"],
      default: "No",
    },
  ]);
  return answer.addTailwind === "Yes";
}

/**
 * Prompt for authentication type
 */
async function promptAuthentication() {
  const answer = await inquirer.prompt([
    {
      type: "list",
      name: "authType",
      message: "Which authentication type would you like to use?",
      choices: ["Web2", "Web3"],
      default: "Web2",
    },
  ]);
  return answer.authType;
}

/**
 * Prompt for additional libraries and tools
 */
async function promptAdditionalLibraries() {
  const answer = await inquirer.prompt([
    {
      type: "checkbox",
      name: "libraries",
      message: "Select any additional libraries or tools you want to add:",
      choices: [
        {
          name: "Material UI - React components implementing Google's Material Design",
          value: "mui",
          short: "Material UI",
        },
        {
          name: "Chakra UI - Modern React component library",
          value: "chakra",
          short: "Chakra UI",
        },
        {
          name: "Shadcn/ui - Beautifully designed components built with Radix UI",
          value: "shadcn",
          short: "Shadcn/ui",
        },
        {
          name: "Twitter Auth - Add Twitter authentication via NextAuth.js",
          value: "twitter-auth",
          short: "Twitter Auth",
        },
        {
          name: "Sign-In with Ethereum (SIWE) - Ethereum-based authentication",
          value: "siwe",
          short: "SIWE",
        },
        {
          name: "Ethers.js - Ethereum library and wallet implementation",
          value: "ethers",
          short: "Ethers.js",
        },
        {
          name: "Wagmi - React hooks for Ethereum",
          value: "wagmi",
          short: "Wagmi",
        },
        {
          name: "Viem - TypeScript interface for Ethereum",
          value: "viem",
          short: "Viem",
        },
        {
          name: "Web3.js - Ethereum JavaScript API",
          value: "web3js",
          short: "Web3.js",
        },
      ],
      pageSize: 10,
    },
  ]);
  return answer.libraries;
}

module.exports = {
  promptFramework,
  promptTailwindCSS,
  promptAuthentication,
  promptAdditionalLibraries,
};
