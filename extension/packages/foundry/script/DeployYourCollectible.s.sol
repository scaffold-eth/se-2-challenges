//SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "../contracts/YourCollectible.sol";
import "./DeployHelpers.s.sol";

/**
 * On localhost, the deployer is a test account that is already funded.
 *
 * To deploy to a live network (e.g. `yarn deploy --network sepolia`), create a deployer account
 * with `yarn generate`, fund it, and check its balance with `yarn account`.
 */
contract DeployYourCollectible is ScaffoldETHDeploy {
    function run() external ScaffoldEthDeployerRunner {
        YourCollectible yourCollectible = new YourCollectible();
        console.logString(string.concat("YourCollectible deployed at: ", vm.toString(address(yourCollectible))));
    }
}
