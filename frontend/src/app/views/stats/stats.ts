import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { PlayerModel } from '../../core/model/player-item.model';
import { PlayersServices } from '../../core/services/players-services';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-stats',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './stats.html',
  styleUrl: './stats.scss'
})
export class Stats implements OnInit{
  player?: PlayerModel;
  PlayerId: FormGroup;
  radarChart?: Chart;

  constructor(private fb: FormBuilder, private playerServices: PlayersServices, private cdRef: ChangeDetectorRef){
    this.PlayerId = this.fb.group({
      id: ['']
    });
  };

  ngOnInit(): void {
    this.loadPlayerById();
  }

  loadPlayerById() {
    const Id = this.PlayerId.get('id')?.value;
    if(!Id) return;

    this.playerServices.getPlayerById(Id).subscribe({
      next: (data) =>{
        console.log('Jugador Recibido:', data);
        this.player = data;
        this.cdRef.detectChanges();
        this.renderChart();
      },
      error: (err) => console.error('Error al obtener jugador por ID:', err)
    });

  }

  renderChart() {
    if (!this.player) return;

    if (this.radarChart) this.radarChart.destroy();

    const stats = [
      this.player.skill_dribbling, 
      this.player.skill_curve,
      this.player.skill_fk_accuracy, 
      this.player.skill_long_passing, 
      this.player.skill_ball_control,
      this.player.skill_moves
    ].map(value => value ?? 0);

    const data = {
      labels: [
        'Dribbling',
        'Curve',
        'FK Accuracy',
        'Long Passing',
        'Ball Control',
        'Moves'
      ],
      datasets: [{
        label: this.player.long_name || 'Habilidades del Jugador',
        data: stats,
        fill: true,
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgb(255, 99, 132)',
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(255, 99, 132)'
      }]
    };

    const config = {
      type: 'radar' as const,
      data: data,
      options: {
        elements: {
          line: {
            borderWidth: 3
          }
        }
      },
    };

    const canvas = document.getElementById('myChart') as HTMLCanvasElement;
    if (canvas) {
      this.radarChart = new Chart(canvas, config);
    }
    else {
      console.error('No se encontró el elemento canvas para renderizar el gráfico.');
    }
  }

  apllyFilters() {
    this.loadPlayerById();
  }
  
  clearFilters() {
    this.PlayerId.reset();
    this.loadPlayerById();
  }

}
