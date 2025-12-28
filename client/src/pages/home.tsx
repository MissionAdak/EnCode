import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, AlertTriangle, HelpCircle, CheckCircle2, ArrowRight, Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { analyzeIngredients, type AnalysisResult } from "@/lib/mock-analyzer";
import bgImage from "@assets/generated_images/soft_abstract_sage_green_organic_shapes_background.png";

const formSchema = z.object({
  ingredients: z.string().min(3, "Please enter at least a few ingredients"),
});

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsAnalyzing(true);
    setResult(null);
    try {
      const analysis = await analyzeIngredients(values.ingredients);
      setResult(analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 flex flex-col items-center relative overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <main className="container max-w-3xl px-4 py-12 md:py-24 relative z-10 flex flex-col gap-12">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-6"
        >
          <div className="inline-flex items-center justify-center p-2 px-4 rounded-full bg-white/50 border border-white/60 shadow-sm backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-primary mr-2" />
            <span className="text-sm font-medium text-muted-foreground tracking-wide uppercase">Ingredient Co-Pilot</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-heading font-light tracking-tight text-foreground">
            Decode your food. <br />
            <span className="font-semibold text-primary">Without the fear.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Paste your ingredients list below. We'll help you understand what actually matters, filtering out the noise so you can decide with confidence.
          </p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="w-full"
        >
          <Card className="border-0 shadow-xl shadow-primary/5 bg-white/80 backdrop-blur-md overflow-hidden ring-1 ring-black/5">
            <CardContent className="p-1">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="relative">
                  <FormField
                    control={form.control}
                    name="ingredients"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea
                            placeholder="Paste ingredients here (e.g., Whole grain oats, sugar, palm oil...)"
                            className="min-h-[160px] md:min-h-[200px] resize-none border-0 bg-transparent text-lg p-6 md:p-8 placeholder:text-muted-foreground/50 focus-visible:ring-0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="absolute bottom-4 left-6" />
                      </FormItem>
                    )}
                  />
                  
                  <div className="absolute bottom-4 right-4">
                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={isAnalyzing || !form.formState.isDirty}
                      className="rounded-full px-8 font-medium transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Thinking...
                        </>
                      ) : (
                        <>
                          Analyze <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="grid gap-6 md:gap-8 w-full"
            >
              <div className="flex items-center justify-between pb-2 border-b border-border/60">
                <h3 className="text-2xl font-heading text-foreground">Analysis</h3>
                <span className="text-sm text-muted-foreground">Based on provided text</span>
              </div>

              {/* 🧠 What matters here */}
              <div className="grid gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-primary/10 text-primary shrink-0 mt-1">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-xl font-medium text-foreground">What matters here</h4>
                    <div className="space-y-2">
                      {result.whatMatters.map((item, i) => (
                        <p key={i} className="text-muted-foreground leading-relaxed">{item}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ⚠️ Things to be aware of */}
              {result.thingsAware.length > 0 && (
                <div className="grid gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-orange-100 text-orange-600 shrink-0 mt-1 dark:bg-orange-900/30 dark:text-orange-400">
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-xl font-medium text-foreground">Things to be aware of</h4>
                      <div className="space-y-2">
                         {result.thingsAware.map((item, i) => (
                          <p key={i} className="text-muted-foreground leading-relaxed">{item}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ❓ What is uncertain */}
              {result.uncertain.length > 0 && (
                <div className="grid gap-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-blue-100 text-blue-600 shrink-0 mt-1 dark:bg-blue-900/30 dark:text-blue-400">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-xl font-medium text-foreground">What is uncertain</h4>
                      <div className="space-y-2">
                        {result.uncertain.map((item, i) => (
                          <p key={i} className="text-muted-foreground leading-relaxed">{item}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ✅ Bottom-line guidance */}
              <Card className="bg-secondary/30 border-secondary border overflow-hidden mt-4">
                <CardContent className="p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="p-4 rounded-full bg-white shadow-sm text-primary shrink-0">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold text-primary-foreground/90 uppercase tracking-wide text-xs">Bottom-line guidance</h4>
                    <p className="text-xl md:text-2xl font-heading font-medium text-foreground leading-snug">
                      {result.guidance}
                    </p>
                  </div>
                </CardContent>
              </Card>

            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
