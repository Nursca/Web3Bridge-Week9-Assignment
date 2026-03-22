// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "forge-std/Test.sol";
import "../src/ERCToken.sol";

contract ERC20TokenTest is Test {
    ERC20Token token;
    address user = address(1);

    function setUp() public {
        token = new ERC20Token();
    }

    function testRequestToken() public {
        vm.prank(user);
        token.requestToken();

        assertGt(token.balanceOf(user), 0);
    }

    function testCooldown() public {
        vm.prank(user);
        token.requestToken();

        vm.prank(user);
        vm.expectRevert("Wait 24 hours");
        token.requestToken();
    }

    function testCooldownAfterTime() public {
        vm.prank(user);
        token.requestToken();

        vm.warp(block.timestamp + 1 days);

        vm.prank(user);
        token.requestToken(); // should pass
    }

    function testMintOnlyOwner() public {
        token.mint(user, 1000);
        assertEq(token.balanceOf(user), 1000);
    }
}
