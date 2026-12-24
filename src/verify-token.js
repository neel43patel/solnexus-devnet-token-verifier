const RPC = process.env.SOLANA_DEVNET_RPC_URL ||
  "https://api.devnet.solana.com";

const TOKEN_PROGRAM =
  "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";

async function rpc(method, params) {
  const response = await fetch(RPC, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method,
      params
    })
  });

  if (!response.ok) {
    throw new Error(`RPC HTTP error: ${response.status}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error.message);
  }

  return data.result;
}

async function verifyToken(mint) {
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(mint)) {
    throw new Error("Invalid Solana mint address.");
  }

  const result = await rpc("getAccountInfo", [
    mint,
    { encoding: "jsonParsed", commitment: "confirmed" }
  ]);

  const account = result.value;

  if (!account) {
    throw new Error("Token mint not found on Devnet.");
  }

  if (account.owner !== TOKEN_PROGRAM) {
    throw new Error("This version supports the classic SPL Token Program only.");
  }

  const parsed = account.data?.parsed;

  if (parsed?.type !== "mint" || !parsed.info) {
    throw new Error("Account is not a valid SPL token mint.");
  }

  const token = parsed.info;

  console.log("\nSOLNEXUS TOKEN VERIFICATION");
  console.log("---------------------------");
  console.log("Network: Solana Devnet");
  console.log("Mint:", mint);
  console.log("Supply:", token.supply);
  console.log("Decimals:", token.decimals);
  console.log("Mint authority:", token.mintAuthority || "Revoked");
  console.log("Freeze authority:", token.freezeAuthority || "None");
  console.log(
    "Supply status:",
    token.mintAuthority === null
      ? "Fixed — mint authority revoked"
      : "Mint authority active"
  );

  console.log("\nRead-only verification complete.");
  console.log("No wallet signing or transaction was performed.");
}

const mint = process.argv[2];

if (!mint) {
  console.error(
    "Usage: npm run verify -- YOUR_DEVNET_MINT_ADDRESS"
  );
  process.exitCode = 1;
} else {
  verifyToken(mint).catch(error => {
    console.error("Verification failed:", error.message);
    process.exitCode = 1;
  });
}
