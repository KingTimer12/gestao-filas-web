import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Trophy, Medal, TrendingUp, Crown } from "lucide-react";
import { Link } from "react-router-dom";

const Ranking = () => {
  const [rankingGeral] = useState([
    { id: 1, nome: "Carlos Alberto", modalidade: "Sinuca", vitorias: 28, derrotas: 5, winrate: 84.8, pontos: 1450 },
    { id: 2, nome: "Maria Santos", modalidade: "Ping Pong", vitorias: 25, derrotas: 8, winrate: 75.7, pontos: 1380 },
    { id: 3, nome: "João Silva", modalidade: "Totó", vitorias: 22, derrotas: 11, winrate: 66.6, pontos: 1290 },
    { id: 4, nome: "Ana Oliveira", modalidade: "Sinuca", vitorias: 20, derrotas: 13, winrate: 60.6, pontos: 1220 },
    { id: 5, nome: "Pedro Costa", modalidade: "Fliperama", vitorias: 18, derrotas: 15, winrate: 54.5, pontos: 1150 },
    { id: 6, nome: "Bruno Lima", modalidade: "Ping Pong", vitorias: 17, derrotas: 16, winrate: 51.5, pontos: 1100 },
    { id: 7, nome: "Carla Souza", modalidade: "Totó", vitorias: 15, derrotas: 18, winrate: 45.4, pontos: 1050 },
    { id: 8, nome: "Rafael Mendes", modalidade: "Sinuca", vitorias: 14, derrotas: 19, winrate: 42.4, pontos: 1000 },
  ]);

  const getPositionColor = (index: number) => {
    if (index === 0) return "from-primary/30 to-primary/10 border-primary/40";
    if (index === 1) return "from-secondary/20 to-secondary/5 border-secondary/30";
    if (index === 2) return "from-accent/20 to-accent/5 border-accent/30";
    return "from-card to-card/50 border-border";
  };

  const getPositionIcon = (index: number) => {
    if (index === 0) return <Crown className="w-6 h-6 text-primary" />;
    if (index === 1) return <Medal className="w-6 h-6 text-secondary" />;
    if (index === 2) return <Medal className="w-6 h-6 text-accent" />;
    return null;
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-glow-pulse">
                <Trophy className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Ranking Geral</h1>
                <p className="text-sm text-muted-foreground">Melhores jogadores de todas as modalidades</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Top 3 Destacado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {rankingGeral.slice(0, 3).map((jogador, index) => (
            <Card
              key={jogador.id}
              className={`p-6 bg-gradient-to-br ${getPositionColor(index)} relative overflow-hidden group hover:scale-105 transition-all`}
            >
              <div className="absolute top-4 right-4">
                {getPositionIcon(index)}
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-bold text-primary-foreground mb-4 group-hover:scale-110 transition-transform">
                  {jogador.nome.split(" ").map(n => n[0]).join("")}
                </div>
                
                <div className={`text-5xl font-bold mb-2 ${
                  index === 0 ? "text-primary" : index === 1 ? "text-secondary" : "text-accent"
                }`}>
                  #{index + 1}
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {jogador.nome}
                </h3>
                
                <Badge variant="outline" className="mb-4">
                  {jogador.modalidade}
                </Badge>
                
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Pontos</span>
                    <span className="font-bold text-foreground">{jogador.pontos}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Winrate</span>
                    <span className="font-bold text-primary">{jogador.winrate}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">V/D</span>
                    <span className="font-bold text-foreground">{jogador.vitorias}/{jogador.derrotas}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Tabs por Modalidade */}
        <Tabs defaultValue="geral" className="w-full">
          <TabsList className="w-full justify-start mb-6 bg-card/50 border border-border">
            <TabsTrigger value="geral">Geral</TabsTrigger>
            <TabsTrigger value="sinuca">Sinuca</TabsTrigger>
            <TabsTrigger value="toto">Totó</TabsTrigger>
            <TabsTrigger value="pingpong">Ping Pong</TabsTrigger>
            <TabsTrigger value="fliperama">Fliperama</TabsTrigger>
          </TabsList>

          <TabsContent value="geral">
            <Card className="p-6 bg-gradient-to-br from-card to-card/50">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                Classificação Completa
              </h2>

              <div className="space-y-3">
                {rankingGeral.map((jogador, index) => (
                  <div
                    key={jogador.id}
                    className={`p-4 rounded-lg bg-gradient-to-br ${getPositionColor(index)} hover:scale-[1.02] transition-all`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                          index < 3 ? "bg-gradient-to-br from-primary to-secondary text-primary-foreground" : "bg-muted text-foreground"
                        }`}>
                          {index + 1}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold text-foreground">{jogador.nome}</p>
                            {index < 3 && getPositionIcon(index)}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {jogador.modalidade}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-right">
                        <div>
                          <p className="text-sm text-muted-foreground">Pontos</p>
                          <p className="text-lg font-bold text-foreground">{jogador.pontos}</p>
                        </div>
                        
                        <div>
                          <p className="text-sm text-muted-foreground">Winrate</p>
                          <div className="flex items-center gap-1">
                            <TrendingUp className="w-4 h-4 text-primary" />
                            <p className="text-lg font-bold text-primary">{jogador.winrate}%</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-muted-foreground">V/D</p>
                          <p className="text-lg font-bold text-foreground">
                            {jogador.vitorias}/{jogador.derrotas}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Outras tabs podem ter conteúdo similar filtrado por modalidade */}
          <TabsContent value="sinuca">
            <Card className="p-8 text-center bg-gradient-to-br from-card to-card/50">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Ranking filtrado por Sinuca</p>
            </Card>
          </TabsContent>
          
          <TabsContent value="toto">
            <Card className="p-8 text-center bg-gradient-to-br from-card to-card/50">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Ranking filtrado por Totó</p>
            </Card>
          </TabsContent>
          
          <TabsContent value="pingpong">
            <Card className="p-8 text-center bg-gradient-to-br from-card to-card/50">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Ranking filtrado por Ping Pong</p>
            </Card>
          </TabsContent>
          
          <TabsContent value="fliperama">
            <Card className="p-8 text-center bg-gradient-to-br from-card to-card/50">
              <Trophy className="w-16 h-16 mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Ranking filtrado por Fliperama</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Ranking;
