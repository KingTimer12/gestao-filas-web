import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Users, Crown, Trophy, CheckCircle2, LogOut, AlertCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const Modalidade = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [usuarioAtual] = useState({ id: 1, nome: "João Silva" }); // Simulando usuário logado
  const [estaNoJogo, setEstaNoJogo] = useState(false);
  const [finalizarDialogOpen, setFinalizarDialogOpen] = useState(false);
  const [filaJogadores, setFilaJogadores] = useState([
    { id: 1, nome: "João Silva", posicao: 1, tempo: "5 min" },
    { id: 2, nome: "Maria Santos", posicao: 2, tempo: "8 min" },
    { id: 3, nome: "Pedro Costa", posicao: 3, tempo: "12 min" },
    { id: 4, nome: "Ana Oliveira", posicao: 4, tempo: "15 min" },
  ]);

  const [partidaAtual] = useState({
    jogador1: "Carlos Alberto",
    jogador2: "Bruno Lima",
    inicio: "14:30",
  });

  const [ranking] = useState([
    { id: 1, nome: "Carlos Alberto", vitorias: 28, derrotas: 5, winrate: 84.8 },
    { id: 2, nome: "Maria Santos", vitorias: 25, derrotas: 8, winrate: 75.7 },
    { id: 3, nome: "João Silva", vitorias: 22, derrotas: 11, winrate: 66.6 },
    { id: 4, nome: "Ana Oliveira", vitorias: 20, derrotas: 13, winrate: 60.6 },
    { id: 5, nome: "Pedro Costa", vitorias: 18, derrotas: 15, winrate: 54.5 },
  ]);

  const usuarioNaFila = filaJogadores.find(j => j.id === usuarioAtual.id);
  const ehProximoNaFila = usuarioNaFila?.posicao === 1;

  const handleSairDaFila = () => {
    setFilaJogadores(filaJogadores.filter(j => j.id !== usuarioAtual.id));
    toast({
      title: "Você saiu da fila",
      description: "Você pode entrar novamente quando quiser.",
    });
  };

  const handleFinalizarPartida = (vencedor: "jogador1" | "jogador2") => {
    const nomeVencedor = vencedor === "jogador1" ? partidaAtual.jogador1 : partidaAtual.jogador2;
    toast({
      title: "Partida finalizada!",
      description: `${nomeVencedor} venceu a partida.`,
    });
    setFinalizarDialogOpen(false);
    setEstaNoJogo(false);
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
              <div className="text-4xl">🎱</div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Sinuca - Mesa 01</h1>
                <p className="text-sm text-muted-foreground">Máximo 2 jogadores • Partidas rápidas</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coluna Esquerda - Fila e Partida */}
          <div className="lg:col-span-2 space-y-6">
            {/* Partida Atual */}
            <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/30">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-primary" />
                  </div>
                  Partida em Andamento
                </h2>
                <Badge className="bg-primary/20 text-primary border-primary/30 animate-glow-pulse">
                  AO VIVO
                </Badge>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-xl font-bold text-primary-foreground">
                      CA
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{partidaAtual.jogador1}</p>
                      <p className="text-sm text-muted-foreground">Jogador 1</p>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <div className="text-4xl font-bold text-primary">VS</div>
                  <p className="text-sm text-muted-foreground mt-2">Iniciado às {partidaAtual.inicio}</p>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center text-xl font-bold text-secondary-foreground">
                      BL
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{partidaAtual.jogador2}</p>
                      <p className="text-sm text-muted-foreground">Jogador 2</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Dialog open={finalizarDialogOpen} onOpenChange={setFinalizarDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                        <CheckCircle2 className="w-4 h-4" />
                        Finalizar Partida
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Quem venceu a partida?</DialogTitle>
                        <DialogDescription>
                          Selecione o vencedor para atualizar o ranking
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 py-4">
                        <Button
                          onClick={() => handleFinalizarPartida("jogador1")}
                          className="w-full h-auto p-4 bg-primary/20 hover:bg-primary/30 text-foreground border border-primary/30"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center text-sm font-bold text-primary-foreground">
                              CA
                            </div>
                            <div className="text-left">
                              <p className="font-bold">{partidaAtual.jogador1}</p>
                              <p className="text-xs text-muted-foreground">Jogador 1</p>
                            </div>
                          </div>
                        </Button>
                        <Button
                          onClick={() => handleFinalizarPartida("jogador2")}
                          className="w-full h-auto p-4 bg-secondary/20 hover:bg-secondary/30 text-foreground border border-secondary/30"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-secondary/50 flex items-center justify-center text-sm font-bold text-secondary-foreground">
                              BL
                            </div>
                            <div className="text-left">
                              <p className="font-bold">{partidaAtual.jogador2}</p>
                              <p className="text-xs text-muted-foreground">Jogador 2</p>
                            </div>
                          </div>
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" className="border-destructive/50 text-destructive hover:bg-destructive/10">
                    Cancelar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Fila de Jogadores */}
            <Card className="p-6 bg-gradient-to-br from-card to-card/50">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <Users className="w-4 h-4 text-secondary" />
                  </div>
                  Fila de Espera
                </h2>
                <Badge variant="outline" className="text-foreground">
                  {filaJogadores.length} aguardando
                </Badge>
              </div>

              {/* Alerta para o próximo da fila */}
              {ehProximoNaFila && (
                <div className="mb-4 p-4 bg-primary/20 border border-primary/40 rounded-lg animate-glow-pulse">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    <div>
                      <p className="font-bold text-primary">É sua vez!</p>
                      <p className="text-sm text-primary/80">Prepare-se para jogar</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {filaJogadores.map((jogador) => (
                  <div
                    key={jogador.id}
                    className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                      jogador.id === usuarioAtual.id
                        ? "bg-primary/20 border border-primary/30"
                        : "bg-muted/30 hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center font-bold text-foreground">
                        {jogador.posicao}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {jogador.nome}
                          {jogador.id === usuarioAtual.id && (
                            <span className="ml-2 text-xs text-primary">(Você)</span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">Na fila há {jogador.tempo}</p>
                      </div>
                    </div>
                    {jogador.posicao === 1 && (
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        Próximo
                      </Badge>
                    )}
                  </div>
                ))}
              </div>

              {usuarioNaFila ? (
                <Button 
                  onClick={handleSairDaFila}
                  variant="outline" 
                  className="w-full mt-6 border-destructive/50 text-destructive hover:bg-destructive/10 gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sair da Fila
                </Button>
              ) : (
                <Button className="w-full mt-6 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  Entrar na Fila
                </Button>
              )}
            </Card>
          </div>

          {/* Coluna Direita - Ranking */}
          <div className="space-y-6">
            <Card className="p-6 bg-gradient-to-br from-card to-card/50">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Trophy className="w-4 h-4 text-primary" />
                </div>
                Ranking
              </h2>

              <div className="space-y-3">
                {ranking.map((jogador, index) => (
                  <div
                    key={jogador.id}
                    className={`p-4 rounded-lg transition-all ${
                      index === 0
                        ? "bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30"
                        : "bg-muted/30 hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="relative">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            index === 0
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          {index + 1}
                        </div>
                        {index === 0 && (
                          <Crown className="absolute -top-2 -right-2 w-5 h-5 text-primary" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground text-sm">{jogador.nome}</p>
                        <div className="flex gap-3 text-xs text-muted-foreground">
                          <span>{jogador.vitorias}V</span>
                          <span>{jogador.derrotas}D</span>
                          <span className="text-primary font-semibold">{jogador.winrate}%</span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-muted/50 rounded-full h-1.5">
                      <div
                        className="bg-primary h-1.5 rounded-full transition-all"
                        style={{ width: `${jogador.winrate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/ranking">
                <Button variant="outline" className="w-full mt-4">
                  Ver Ranking Completo
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modalidade;
