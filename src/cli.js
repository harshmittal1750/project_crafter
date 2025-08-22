#!/usr/bin/env node

const { program } = require("commander");
const workflow = require("./modules/workflow");

// Set up the CLI program
program
  .name("project-crafter")
  .description("A CLI tool for crafting modern web projects")
  .version("1.0.0");

// Add create-app command that takes project name as argument
program
  .command("create-app <projectName>")
  .description("Create a new app with the specified project name")
  .action(async (projectName) => {
    try {
      await workflow.createProject(projectName);
    } catch (error) {
      console.error(`\n❌ Unexpected error: ${error.message}`);
      console.error(`\n🔧 Please report this issue or try again.`);
      process.exit(1);
    }
  });

// Add framework selection command (legacy support)
program
  .command("framework")
  .description("Select a framework (interactive mode)")
  .action(async () => {
    const { promptFramework } = require("./modules/prompts");

    try {
      const framework = await promptFramework();
      console.log(`You selected: ${framework}`);
      console.log(`\n💡 To create a project, use:`);
      console.log(`   project-crafter create-app <project-name>`);
    } catch (error) {
      console.error(`\n❌ Error: ${error.message}`);
      process.exit(1);
    }
  });

// Add info command
program
  .command("info")
  .description("Display information about project-crafter")
  .action(() => {
    console.log(`
🚀 Project Crafter v1.0.0
A CLI tool for crafting modern web projects

✨ Features:
  • Next.js & React project creation
  • Automatic Tailwind CSS setup
  • Web2 authentication (NextAuth.js)
  • Web3 authentication (RainbowKit)
  • TypeScript support
  • Production-ready configurations

📖 Usage:
  project-crafter create-app <project-name>
  project-crafter framework
  project-crafter info

🔗 Repository: https://github.com/your-username/project-crafter
📧 Issues: https://github.com/your-username/project-crafter/issues
    `);
  });

// Parse command line arguments
program.parse();

// Show help if no command is provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
