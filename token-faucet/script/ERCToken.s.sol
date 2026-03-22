// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script} from "forge-std/Script.sol";
import {ERCToken} from "../src/ERCToken.sol";

contract ERCTokenScript is Script {
    ERCToken public token;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        token = new ERCToken();

        vm.stopBroadcast();
    }
}
