import { artifacts, deployScript } from "../rocketh/deploy.js";

/**
 * Deploys a contract named "Voting" using the deployer account.
 *
 * On localhost, the deployer is a test account that is already funded.
 *
 * To deploy to a live network (e.g. `yarn deploy --network sepolia`), create a deployer account
 * with `yarn generate`, fund it, and check its balance with `yarn account`.
 */
export default deployScript(
  async ({ deploy, namedAccounts }) => {
    const { deployer } = namedAccounts;

    const ownerAddress = "0x0000000000000000000000000000000000000001";

    /// checkpoint 6 //////
    const verifierAddress = "0x0000000000000000000000000000000000000002"; // placeholder
    // const verifier = await deploy("HonkVerifier", {
    //   account: deployer,
    //   artifact: artifacts.HonkVerifier,
    //   args: [],
    // });

    /// checkpoint 2 //////
    const leanIMTAddress = "0x0000000000000000000000000000000000000003"; // placeholder
    // const poseidon3 = await deploy("PoseidonT3", {
    //   account: deployer,
    //   artifact: artifacts.PoseidonT3,
    //   args: [],
    // });

    // const leanIMT = await deploy(
    //   "LeanIMT",
    //   {
    //     account: deployer,
    //     artifact: artifacts.LeanIMT,
    //     args: [],
    //   },
    //   {
    //     libraries: {
    //       PoseidonT3: poseidon3.address,
    //     },
    //   },
    // );

    await deploy(
      "Voting",
      {
        account: deployer,
        artifact: artifacts.Voting,
        args: [ownerAddress, verifierAddress, "Should we build zk apps?"],
      },
      {
        libraries: {
          LeanIMT: leanIMTAddress,
        },
      },
    );
  },
  // Tags are useful if you have multiple deploy files and only want to run one of them.
  // e.g. yarn deploy --tags YourVotingContract
  { tags: ["YourVotingContract"] },
);
