import { artifacts, deployScript } from "../rocketh/deploy.js";

/**
 * Deploys a contract named "YourToken" using the deployer account.
 *
 * On localhost, the deployer is a test account that is already funded.
 *
 * To deploy to a live network (e.g. `yarn deploy --network sepolia`), create a deployer account
 * with `yarn generate`, fund it, and check its balance with `yarn account`.
 */
export default deployScript(
  async ({ deploy, namedAccounts }) => {
    const { deployer } = namedAccounts;

    await deploy("YourToken", {
      account: deployer,
      artifact: artifacts.YourToken,
      args: [],
    });
  },
  // Tags are useful if you have multiple deploy files and only want to run one of them.
  // e.g. yarn deploy --tags YourToken
  { tags: ["YourToken"] },
);
