import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-7xl font-light text-muted-foreground">404</h1>
        <p className="text-muted-foreground">Página não encontrada.</p>
        <Button asChild><Link to="/">Voltar para o início</Link></Button>
      </div>
    </div>
  );
}
