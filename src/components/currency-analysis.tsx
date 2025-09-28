"use client";

import { useState } from "react";
import type { Currency } from "@/lib/types";
import { currencyValueAnalysis, CurrencyValueAnalysisInput } from "@/ai/flows/currency-value-analysis";
import { Button } from "./ui/button";
import { BrainCircuit, Loader2, Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Input } from "./ui/input";
import { formatDistanceToNow } from "date-fns";

type CurrencyAnalysisProps = {
  currency: Currency;
  gameName: string;
  onUpdate: (currency: Currency) => void;
};

const formSchema = z.object({
  minThreshold: z.coerce.number().optional(),
  maxThreshold: z.coerce.number().optional(),
  timeIntervalDays: z.coerce.number().positive().optional(),
});

export function CurrencyAnalysis({ currency, gameName, onUpdate }: CurrencyAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      minThreshold: currency.minThreshold,
      maxThreshold: currency.maxThreshold,
      timeIntervalDays: currency.timeIntervalDays,
    },
  });

  const handleAnalyze = async (values: z.infer<typeof formSchema>) => {
    const latestPack = [...currency.packs].sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime())[0];

    if (!latestPack) {
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: "Please add at least one purchase pack before analyzing.",
      });
      return;
    }

    setIsAnalyzing(true);

    try {
      const input: CurrencyValueAnalysisInput = {
        gameName,
        currencyName: currency.name,
        purchasePrice: latestPack.price,
        unitCost: latestPack.unitCost,
        dateAdded: latestPack.dateAdded,
        currencyMinimumThreshold: values.minThreshold,
        currencyMaximumThreshold: values.maxThreshold,
        timeIntervalDays: values.timeIntervalDays,
      };

      const result = await currencyValueAnalysis(input);

      onUpdate({
        ...currency,
        ...values,
        analysis: {
          result: result.analysisResult,
          timestamp: new Date().toISOString(),
        },
      });

      toast({
        title: "Analysis Complete",
        description: `AI insights for ${currency.name} have been updated.`,
      });
    } catch (error) {
      console.error("AI Analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "The AI analysis could not be completed. Please try again.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h4 className="text-sm font-semibold flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-accent"/>
            AI-Powered Analysis
        </h4>
        <p className="text-sm text-muted-foreground">Set thresholds to get AI-driven insights and warnings.</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleAnalyze)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField control={form.control} name="minThreshold" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Min Unit Cost</FormLabel>
                        <FormControl><Input type="number" step="0.0001" placeholder="$0.0050" {...field} /></FormControl>
                    </FormItem>
                )}/>
                <FormField control={form.control} name="maxThreshold" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Max Unit Cost</FormLabel>
                        <FormControl><Input type="number" step="0.0001" placeholder="$0.0150" {...field} /></FormControl>
                    </FormItem>
                )}/>
                <FormField control={form.control} name="timeIntervalDays" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Time Interval (Days)</FormLabel>
                        <FormControl><Input type="number" placeholder="e.g., 30" {...field} /></FormControl>
                    </FormItem>
                )}/>
            </div>
             <Button type="submit" disabled={isAnalyzing} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                {isAnalyzing ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</>
                ) : (
                    <><Wand2 className="mr-2 h-4 w-4" /> Run Analysis</>
                )}
            </Button>
        </form>
      </Form>

      {currency.analysis && (
         <Card className="bg-background">
            <CardHeader>
                <CardTitle className="text-base">Latest Analysis Result</CardTitle>
                <CardDescription>
                    {formatDistanceToNow(new Date(currency.analysis.timestamp), { addSuffix: true })}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-gray-300 whitespace-pre-wrap">{currency.analysis.result}</p>
            </CardContent>
         </Card>
      )}
    </div>
  );
}
