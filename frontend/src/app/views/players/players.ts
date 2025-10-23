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
  isExporting: boolean = false;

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


  exportToCSV() {
    this.isExporting = true;
    const filters = this.filterForm.value;
    
    console.log('Exportando CSV con filtros:', filters);
    
    this.playerService.exportCSV({
      name: filters.name,
      club: filters.club,
      position: filters.position
    }).subscribe({
      next: (blob: Blob) => {
        
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        a.download = `players_${timestamp}.csv`;
        
        document.body.appendChild(a);
        a.click();
        
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        this.isExporting = false;
        
        console.log('CSV exportado exitosamente');
      },
      error: (err) => {
        console.error('Error al exportar CSV:', err);
        alert('Error al descargar el archivo CSV');
        this.isExporting = false;
      }
    });
  }

  hasActiveFilters(): boolean {
    const values = this.filterForm.value;
    return !!(values.name || values.club || values.position);
  }

  get totalPlayers(): number {
    return this.players.length;
  }

}
