import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { PlayersServices } from '../../core/services/players-services';
import { PlayerModel } from '../../core/model/player-item.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-players',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './players.html',
  styleUrls: ['./players.scss']
})
export class Players implements OnInit {
  players: PlayerModel[] = [];
  filterForm: FormGroup;

  constructor(private fb: FormBuilder, private playerService: PlayersServices, private cdRef: ChangeDetectorRef) {
    this.filterForm = this.fb.group({
      name: [''],
      club: [''],
      position: ['']
    });
  }

  ngOnInit(): void {
    const token = localStorage.getItem('authToken');
    if (!token){
      alert('Debes iniciar sesión para ver los jugadores'); 
      return;
    }
    this.loadPlayers();
  }

  loadPlayers() {
    const filters = this.filterForm.value;
    console.log('Filtrando con:', filters);
    this.playerService.getPlayers({
      name: filters.name,
      club: filters.club,
      position: filters.position
    }).subscribe({
      next: (data) => {
        console.log('Jugadores Recibidos:', data);
        this.players = data;
        this.cdRef.detectChanges();
      },
      error: (err) => console.error('Error al obtener jugadores:', err)
    });
  }

  applyFilters() {
    this.loadPlayers();
  }

  clearFilters() {
    this.filterForm.reset();
    this.loadPlayers();
  }
}
