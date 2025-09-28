"use client";

import { useState } from "react";
import type { Game, Currency, PurchasePack } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GameDetails } from "@/components/game-details";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AddGameDialog } from "@/components/add-game-dialog";
import { Gamepad, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export function GameDashboard() {
  const [games, setGames] = useLocalStorage<Game[]>("valu-track-games", []);
  const { toast } = useToast();

  const handleAddGame = (title: string) => {
    if (games.some(g => g.title.toLowerCase() === title.toLowerCase())) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "A game with this title already exists.",
        });
        return;
    }
    const newGame: Game = {
      id: crypto.randomUUID(),
      title,
      currencies: [],
    };
    setGames(prevGames => [...prevGames, newGame]);
    toast({
        title: "Game Added",
        description: `"${title}" has been added to your tracker.`,
    });
  };

  const handleDeleteGame = (gameId: string) => {
    setGames(prevGames => prevGames.filter(g => g.id !== gameId));
    toast({
        title: "Game Removed",
        description: "The game has been removed from your tracker.",
    });
  };

  const handleUpdateGame = (updatedGame: Game) => {
    setGames(prevGames =>
      prevGames.map(g => (g.id === updatedGame.id ? updatedGame : g))
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-headline">Your Games</h2>
        <AddGameDialog onAddGame={handleAddGame} />
      </div>

      {games.length === 0 ? (
        <Card className="text-center py-20 border-dashed border-2 border-muted-foreground/30 bg-card/50">
          <CardHeader>
            <div className="mx-auto bg-muted rounded-full p-4 w-fit">
              <Gamepad className="w-12 h-12 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">No Games Tracked Yet</CardTitle>
            <CardDescription>
              Click 'Add Game' to start tracking your favorite game economies!
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <Accordion type="multiple" className="w-full space-y-4">
          {games.map(game => (
            <AccordionItem
              value={game.id}
              key={game.id}
              className="border-b-0"
            >
              <Card className="overflow-hidden">
                <AccordionTrigger className="p-6 hover:no-underline hover:bg-white/5 transition-colors">
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xl font-bold text-left">{game.title}</span>
                    <div className="flex items-center gap-2 pr-4">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={e => e.stopPropagation()}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete "{game.title}" and all its tracked currency data. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              onClick={e => {
                                e.stopPropagation();
                                handleDeleteGame(game.id);
                              }}
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-0">
                  <div className="p-6 bg-black/20">
                    <GameDetails game={game} onUpdate={handleUpdateGame} />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
