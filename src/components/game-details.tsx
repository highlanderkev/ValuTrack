"use client";

import type { Game, Currency } from "@/lib/types";
import { AddCurrencyDialog } from "./add-currency-dialog";
import { CurrencyCard } from "./currency-card";

type GameDetailsProps = {
  game: Game;
  onUpdate: (game: Game) => void;
};

export function GameDetails({ game, onUpdate }: GameDetailsProps) {
  const handleAddCurrency = (name: string) => {
    const newCurrency: Currency = {
      id: crypto.randomUUID(),
      name,
      packs: [],
    };
    const updatedGame = {
      ...game,
      currencies: [...game.currencies, newCurrency],
    };
    onUpdate(updatedGame);
  };

  const handleUpdateCurrency = (updatedCurrency: Currency) => {
    const updatedGame = {
      ...game,
      currencies: game.currencies.map(c =>
        c.id === updatedCurrency.id ? updatedCurrency : c
      ),
    };
    onUpdate(updatedGame);
  };
  
  const handleDeleteCurrency = (currencyId: string) => {
    const updatedGame = {
        ...game,
        currencies: game.currencies.filter(c => c.id !== currencyId),
    };
    onUpdate(updatedGame);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-300">Tracked Currencies</h3>
        <AddCurrencyDialog onAddCurrency={handleAddCurrency} />
      </div>
      {game.currencies.length === 0 ? (
        <p className="text-muted-foreground text-center py-4">No currencies added yet.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {game.currencies.map(currency => (
            <CurrencyCard
              key={currency.id}
              currency={currency}
              gameName={game.title}
              onUpdate={handleUpdateCurrency}
              onDelete={handleDeleteCurrency}
            />
          ))}
        </div>
      )}
    </div>
  );
}
