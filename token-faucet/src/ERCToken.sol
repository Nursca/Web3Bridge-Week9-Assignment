// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

import "openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";
import "openzeppelin-contracts/contracts/access/Ownable.sol";

contract ERCToken is ERC20, Ownable {

    uint256 public constant MAX_SUPPLY = 10_000_000 * 1e18;
    uint256 public constant FAUCET_AMOUNT = 100 * 1e18;
    uint256 public constant COOLDOWN = 1 days;

    mapping(address => uint256) public lastRequestTime;

    constructor() ERC20("NurscaFaucet", "NFT") Ownable(msg.sender) {}

    function requestToken() external {
        if (lastRequestTime[msg.sender] != 0) {
            require(
                block.timestamp >= lastRequestTime[msg.sender] + COOLDOWN,
                "Wait 24 hours"
            );   
        }
        

        require(totalSupply() + FAUCET_AMOUNT <= MAX_SUPPLY, "Max supply reached");

        lastRequestTime[msg.sender] = block.timestamp;
        _mint(msg.sender, FAUCET_AMOUNT);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "Exceeds max supply");
        _mint(to, amount);
    }

    function getRemainingCooldown(address user) external view returns (uint256) {
        if (lastRequestTime[user] == 0) {
            return 0;
        }
        if (block.timestamp >= lastRequestTime[user] + COOLDOWN) {
            return 0;
        }
        return (lastRequestTime[user] + COOLDOWN) - block.timestamp;
    }
}
