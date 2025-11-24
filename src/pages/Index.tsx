import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Users, Clock, Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [novaModalidadeOpen, setNovaModalidadeOpen] = useState(false);
  const [nomeModalidade, setNomeModalidade] = useState("");
  const [iconeSelecionado, setIconeSelecionado] = useState("🎮");
  const [modalidades, setModalidades] = useState([
    {
      id: 1,
      nome: "Sinuca - Mesa 01",
      icon: "🎱",
      filaAtual: 4,
      emJogo: true,
      jogadores: ["João", "Maria"],
    },
    {
      id: 2,
      nome: "Totó",
      icon: "⚽",
      filaAtual: 2,
      emJogo: false,
      jogadores: [],
    },
    {
      id: 3,
      nome: "Ping Pong",
      icon: "🏓",
      filaAtual: 6,
      emJogo: true,
      jogadores: ["Pedro", "Ana"],
    },
    {
      id: 4,
      nome: "Fliperama",
      icon: "🕹️",
      filaAtual: 3,
      emJogo: false,
      jogadores: [],
    },
  ]);

  const iconesDisponiveis = ["🎱", "⚽", "🏓", "🕹️", "🎯", "🎮", "🎲", "🃏", "🏀", "🎾"];

  const handleCriarModalidade = () => {
    if (!nomeModalidade.trim()) {
      toast({
        title: "Erro",
        description: "Digite um nome para a modalidade",
        variant: "destructive",
      });
      return;
    }

    const novaModalidade = {
      id: modalidades.length + 1,
      nome: nomeModalidade,
      icon: iconeSelecionado,
      filaAtual: 0,
      emJogo: false,
      jogadores: [],
    };

    setModalidades([...modalidades, novaModalidade]);
    toast({
      title: "Modalidade criada!",
      description: `${nomeModalidade} foi adicionada com sucesso.`,
    });
    
    setNomeModalidade("");
    setIconeSelecionado("🎮");
    setNovaModalidadeOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center animate-glow-pulse">
                <Gamepad2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">GameQueue</h1>
                <p className="text-xs text-muted-foreground">Sistema de Filas</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Link to="/ranking">
                <Button variant="outline" className="gap-2">
                  <Trophy className="w-4 h-4" />
                  Ranking
                </Button>
              </Link>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <Users className="w-4 h-4" />
                Perfil
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/40 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Na Fila</p>
                <p className="text-2xl font-bold text-foreground">15</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-secondary/20 hover:border-secondary/40 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                <Gamepad2 className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Em Jogo</p>
                <p className="text-2xl font-bold text-foreground">4</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20 hover:border-primary/40 transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Partidas Hoje</p>
                <p className="text-2xl font-bold text-foreground">23</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Modalidades */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-foreground">Modalidades</h2>
          <Dialog open={novaModalidadeOpen} onOpenChange={setNovaModalidadeOpen}>
            <DialogTrigger asChild>
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                + Nova Modalidade
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Criar Nova Modalidade</DialogTitle>
                <DialogDescription>
                  Adicione uma nova modalidade ao sistema de filas
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome da Modalidade</Label>
                  <Input
                    id="nome"
                    placeholder="Ex: Sinuca - Mesa 02"
                    value={nomeModalidade}
                    onChange={(e) => setNomeModalidade(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Selecione um Ícone</Label>
                  <div className="grid grid-cols-5 gap-2">
                    {iconesDisponiveis.map((icone) => (
                      <button
                        key={icone}
                        onClick={() => setIconeSelecionado(icone)}
                        className={`text-3xl p-3 rounded-lg border-2 transition-all hover:scale-110 ${
                          iconeSelecionado === icone
                            ? "border-primary bg-primary/20"
                            : "border-border bg-muted/30"
                        }`}
                      >
                        {icone}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setNovaModalidadeOpen(false)}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={handleCriarModalidade}
                >
                  Criar
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modalidades.map((modalidade) => (
            <Link key={modalidade.id} to={`/modalidade/${modalidade.id}`}>
              <Card className="group p-6 bg-gradient-to-br from-card to-card/50 border-border hover:border-primary/60 transition-all hover:scale-105 cursor-pointer animate-slide-up">
                <div className="flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div className="text-5xl">{modalidade.icon}</div>
                    {modalidade.emJogo && (
                      <div className="px-3 py-1 bg-primary/20 text-primary text-xs font-semibold rounded-full animate-glow-pulse">
                        EM JOGO
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {modalidade.nome}
                    </h3>
                    
                    {modalidade.emJogo && (
                      <div className="mb-3 p-2 bg-muted/50 rounded-lg">
                        <p className="text-xs text-muted-foreground mb-1">Jogando agora:</p>
                        <p className="text-sm font-semibold text-foreground">
                          {modalidade.jogadores.join(" vs ")}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">
                        {modalidade.filaAtual} na fila
                      </span>
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground group-hover:shadow-[0_0_20px_hsl(158_64%_52%/0.4)] transition-all"
                  >
                    Entrar na Fila
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
