import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function App() {
  const [goldCoins, setGoldCoins] = useState(1000);
  const [sweepCoins, setSweepCoins] = useState(10);
  const [message, setMessage] = useState("Welcome to MiniCasino!");

  // Simple slot machine mock
  const spinSlots = () => {
    const symbols = ["🍒", "🍋", "⭐", "7️⃣"];
    const reel = [
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)],
      symbols[Math.floor(Math.random() * symbols.length)]
    ];

    setGoldCoins((prev) => prev - 10);

    if (reel[0] === reel[1] && reel[1] === reel[2]) {
      setGoldCoins((prev) => prev + 200);
      setMessage(`You hit JACKPOT! ${reel.join(" ")}`);
    } else {
      setMessage(`Spin result: ${reel.join(" ")}`);
    }
  };

  // Daily bonus
  const claimBonus = () => {
    setGoldCoins((prev) => prev + 100);
    setSweepCoins((prev) => prev + 1);
    setMessage("You claimed your daily bonus!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-gray-900 text-white p-6">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4">🎰 MiniCasino</h1>
        <p className="mb-6">A simple Stake.us style social casino prototype</p>

        <Card className="mb-6">
          <CardContent className="p-4 flex justify-between text-xl">
            <span>Gold Coins: {goldCoins}</span>
            <span>Sweep Coins: {sweepCoins}</span>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Button className="w-full" onClick={spinSlots} disabled={goldCoins < 10}>
            Spin Slots (Cost: 10 Gold)
          </Button>
          <Button className="w-full" onClick={claimBonus}>
            Claim Daily Bonus
          </Button>
        </div>

        <p className="mt-6 text-lg">{message}</p>
      </div>
    </div>
  );
}
