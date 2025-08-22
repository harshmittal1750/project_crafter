const fs = require("fs");
const path = require("path");
const templates = require("./templates");

/**
 * Configure Tailwind CSS for Next.js
 */
function configureNextJSTailwind(projectName) {
  const projectPath = `./${projectName}`;

  try {
    // Write tailwind.config.js
    fs.writeFileSync(
      path.join(projectPath, "tailwind.config.js"),
      templates.getNextJSTailwindConfig()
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
        fs.writeFileSync(cssPath, templates.getTailwindCSSDirectives());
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
    throw error;
  }
}

/**
 * Configure Tailwind CSS for React
 */
function configureReactTailwind(projectName) {
  const projectPath = `./${projectName}`;

  try {
    // Write tailwind.config.js
    fs.writeFileSync(
      path.join(projectPath, "tailwind.config.js"),
      templates.getReactTailwindConfig()
    );

    // Update src/index.css
    const indexCSSPath = path.join(projectPath, "src/index.css");

    if (fs.existsSync(indexCSSPath)) {
      fs.writeFileSync(indexCSSPath, templates.getTailwindCSSDirectives());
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
    throw error;
  }
}

/**
 * Set up NextAuth.js for Next.js
 */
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
    fs.writeFileSync(nextAuthRoute, templates.getNextAuthAPIRoute());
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
      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = templates.getNextAuthAppLayout(isTypeScript);
        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with SessionProvider`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = templates.getNextAuthPagesApp(isTypeScript);
        fs.writeFileSync(targetFile, appContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with SessionProvider`
        );
      }
    }

    // Create .env.example file
    const envExamplePath = path.join(projectPath, ".env.example");
    fs.writeFileSync(envExamplePath, templates.getNextAuthEnvTemplate());
    console.log(`✅ Created .env.example with required environment variables`);

    // Create a basic sign-in page example
    const authPagesDir = path.join(projectPath, "pages/auth");
    if (!fs.existsSync(authPagesDir)) {
      fs.mkdirSync(authPagesDir, { recursive: true });
    }

    const signInPagePath = path.join(authPagesDir, "signin.js");
    fs.writeFileSync(signInPagePath, templates.getNextAuthSignInPage());
    console.log(`✅ Created example sign-in page: pages/auth/signin.js`);
  } catch (error) {
    console.error(`❌ Error setting up NextAuth.js: ${error.message}`);
    throw error;
  }
}

/**
 * Set up Web3 providers in Next.js
 */
function setupNextJSWeb3Providers(projectName) {
  const projectPath = `./${projectName}`;

  // Check for App Router or Pages Router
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
      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = templates.getRainbowKitAppLayout(isTypeScript);
        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Web3 providers`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = templates.getRainbowKitPagesApp(isTypeScript);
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
      fs.writeFileSync(
        wagmiConfigPath,
        templates.getRainbowKitWagmiConfig(projectName)
      );
      console.log(
        `✅ Created ${path.relative(projectPath, wagmiConfigPath)} configuration file`
      );
    } catch (error) {
      console.error(`❌ Error setting up Web3 providers: ${error.message}`);
      throw error;
    }
  } else {
    console.log(`⚠️  Could not find _app.js/tsx or layout.js/tsx file.`);
    console.log(
      `Please manually set up the Web3 providers in your main app file.`
    );
  }
}

/**
 * Set up Material UI for Next.js
 */
function setupNextJSMaterialUI(projectName) {
  const projectPath = `./${projectName}`;

  // Check for App Router or Pages Router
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
      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = templates.getMaterialUIAppLayout(isTypeScript);
        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Material UI ThemeProvider`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = templates.getMaterialUIPagesApp(isTypeScript);
        fs.writeFileSync(targetFile, appContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Material UI ThemeProvider`
        );
      }

      // Create theme file
      const themeFilePath = path.join(
        projectPath,
        isAppRouter ? "app/theme.js" : "theme.js"
      );
      fs.writeFileSync(themeFilePath, templates.getMaterialUITheme());
      console.log(
        `✅ Created ${path.relative(projectPath, themeFilePath)} theme configuration`
      );
    } catch (error) {
      console.error(`❌ Error setting up Material UI: ${error.message}`);
      throw error;
    }
  } else {
    console.log(`⚠️  Could not find _app.js/tsx or layout.js/tsx file.`);
    console.log(
      `Please manually set up the Material UI ThemeProvider in your main app file.`
    );
  }
}

/**
 * Set up Chakra UI for Next.js
 */
function setupNextJSChakraUI(projectName) {
  const projectPath = `./${projectName}`;

  // Check for App Router or Pages Router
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
      if (isAppRouter) {
        // App Router setup (layout.js/tsx)
        const layoutContent = templates.getChakraUIAppLayout(isTypeScript);
        fs.writeFileSync(targetFile, layoutContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Chakra UI ChakraProvider`
        );
      } else {
        // Pages Router setup (_app.js/tsx)
        const appContent = templates.getChakraUIPagesApp(isTypeScript);
        fs.writeFileSync(targetFile, appContent);
        console.log(
          `✅ Updated ${path.relative(projectPath, targetFile)} with Chakra UI ChakraProvider`
        );
      }
    } catch (error) {
      console.error(`❌ Error setting up Chakra UI: ${error.message}`);
      throw error;
    }
  } else {
    console.log(`⚠️  Could not find _app.js/tsx or layout.js/tsx file.`);
    console.log(
      `Please manually set up the Chakra UI ChakraProvider in your main app file.`
    );
  }
}

/**
 * Set up Material UI for React
 */
function setupReactMaterialUI(projectName) {
  const projectPath = `./${projectName}`;

  try {
    // Update src/index.js with Material UI providers
    const indexJSPath = path.join(projectPath, "src/index.js");

    if (fs.existsSync(indexJSPath)) {
      fs.writeFileSync(indexJSPath, templates.getReactMaterialUIIndex());
      console.log(`✅ Updated src/index.js with Material UI ThemeProvider`);
    }

    // Create theme file
    const themeFilePath = path.join(projectPath, "src/theme.js");
    fs.writeFileSync(themeFilePath, templates.getMaterialUITheme());
    console.log(`✅ Created src/theme.js theme configuration`);
  } catch (error) {
    console.error(
      `❌ Error setting up Material UI for React: ${error.message}`
    );
    throw error;
  }
}

/**
 * Set up Chakra UI for React
 */
function setupReactChakraUI(projectName) {
  const projectPath = `./${projectName}`;

  try {
    // Update src/index.js with Chakra UI providers
    const indexJSPath = path.join(projectPath, "src/index.js");

    if (fs.existsSync(indexJSPath)) {
      fs.writeFileSync(indexJSPath, templates.getReactChakraUIIndex());
      console.log(`✅ Updated src/index.js with Chakra UI ChakraProvider`);
    }
  } catch (error) {
    console.error(`❌ Error setting up Chakra UI for React: ${error.message}`);
    throw error;
  }
}

module.exports = {
  configureNextJSTailwind,
  configureReactTailwind,
  setupNextAuthJS,
  setupNextJSWeb3Providers,
  setupNextJSMaterialUI,
  setupNextJSChakraUI,
  setupReactMaterialUI,
  setupReactChakraUI,
};
