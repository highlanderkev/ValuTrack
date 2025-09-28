"use client";

import type { Currency, PurchasePack } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AddPackDialog } from "./add-pack-dialog";
import { CurrencyAnalysis } from "./currency-analysis";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { Trash2 } from "lucide-react";

type CurrencyCardProps = {
  currency: Currency;
  gameName: string;
  onUpdate: (currency: Currency) => void;
  onDelete: (currencyId: string) => void;
};

export function CurrencyCard({ currency, gameName, onUpdate, onDelete }: CurrencyCardProps) {
  const handleAddPack = (amount: number, price: number) => {
    const newPack: PurchasePack = {
      id: crypto.randomUUID(),
      amount,
      price,
      unitCost: price / amount,
      dateAdded: new Date().toISOString(),
    };
    onUpdate({ ...currency, packs: [...currency.packs, newPack] });
  };
  
  const handleDeletePack = (packId: string) => {
    onUpdate({ ...currency, packs: currency.packs.filter(p => p.id !== packId) });
  };


  return (
    <Card className="bg-card/70 flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{currency.name}</CardTitle>
                <CardDescription>Purchase packs and analysis</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mt-2 -mr-2" onClick={() => onDelete(currency.id)}>
                <Trash2 className="w-4 h-4"/>
            </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          {currency.packs.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No purchase packs added.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Amount</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Cost/Unit</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currency.packs.map(pack => (
                  <TableRow key={pack.id}>
                    <TableCell className="font-medium">{pack.amount.toLocaleString()}</TableCell>
                    <TableCell>${pack.price.toFixed(2)}</TableCell>
                    <TableCell className="text-muted-foreground">${pack.unitCost.toFixed(4)}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDeletePack(pack.id)}>
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch p-0">
         <div className="p-6">
            <AddPackDialog onAddPack={handleAddPack} />
         </div>
        <Separator />
        <div className="p-6">
            <CurrencyAnalysis currency={currency} onUpdate={onUpdate} gameName={gameName} />
        </div>
      </CardFooter>
    </Card>
  );
}
