async function main() {
  const Token = await ethers.getContractFactory("Token");
  const token = await Token.deploy(1000000); // 1M tokens
  console.log("Token deployed to:", token.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
