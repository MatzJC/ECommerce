import { Injectable } from '@angular/core';
import { Game } from '../../pages/games/games'; // Importa a interface Game

@Injectable({
  providedIn: 'root'
})
export class GameService {

  // Dados MOVIMENTOS AQUI para serem acessíveis por todos os componentes
  private allGames: Game[] = [
    {
      id: "destiny",
      titulo: "Destiny",
      texto: "No futuro distante, a humanidade expandiu-se pelo Sistema Solar, mas sofreu um evento catastrófico chamado Colapso que quase a levou à extinção. A única cidade restante da humanidade é protegida por uma esfera gigantesca conhecida como o Viajante, que concede poderes divinos a guerreiros chamados Guardiões para combater as ameaças alienígenas e proteger o que resta da espécie.",
      img: "https://assets-prd.ignimgs.com/2022/01/05/destiny-1-button-1641412440685.jpg",
      price: 199.90
    },
    {
      id: "codBO2",
      titulo: "Call of Duty Black Ops II",
      texto: "Gira em torno de uma conspiração que envolve duas linhas do tempo: uma na Guerra Fria (1986-1989) e outra no futuro próximo (2025). O protagonista é Alex Mason no passado, lutando contra o antagonista Raul Menendez, e seu filho David Mason no futuro, que também enfrenta Menendez.",
      img: "https://tse2.mm.bing.net/th/id/OIP.LUAvdbVaa2e1Lqlv74JR2QHaJQ?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      price: 199.90
    },
    {
      id: "spiderman2",
      titulo: "Marvel's Spider-Man 2",
      texto: "Peter Parker e Miles Morales precisam se unir para enfrentar a ameaça do monstro Venom e uma nova perigosa ameaça simbiótica, equilibrando suas vidas pessoais com a responsabilidade de proteger Nova York.",
      img: "https://upload.wikimedia.org/wikipedia/en/0/0f/SpiderMan2PS5BoxArt.jpeg",
      price: 199.90
    }
  ];

  constructor() { }

  getAllGames(): Game[] {
    return this.allGames;
  }

  // Método essencial para a GamePage
  getGameById(id: string): Game | undefined {
    // Procura na lista o jogo cujo ID corresponde ao ID da rota
    return this.allGames.find(game => game.id === id);
  }
}

