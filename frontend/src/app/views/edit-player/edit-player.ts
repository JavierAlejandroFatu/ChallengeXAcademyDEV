import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PlayersServices } from '../../core/services/players-services';
import { PlayerModel } from '../../core/model/player-item.model';

@Component({
  selector: 'app-edit-player',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './edit-player.html',
  styleUrl: './edit-player.scss'
})
export class EditPlayer {
  playerForm: FormGroup;
  playerData?: PlayerModel;

  constructor(
    private fb: FormBuilder,
    private playerService: PlayersServices,
    private cdRef: ChangeDetectorRef
  ) {
    this.playerForm = this.fb.group({
      id: [''], 
      long_name: [''],
      player_positions: [''],
      club_name: [''],
      nationality_name: [''],
      overall: [''],
      skill_dribbling: [''],
      skill_curve: [''],
      skill_fk_accuracy: [''],
      skill_long_passing: [''],
      skill_ball_control: [''],
      skill_moves: ['']
    });
  }

  loadPlayerById() {
    const id = this.playerForm.value.id;
    if (!id) {
      alert('Por favor, ingresa un ID de jugador');
      return;
    }

    this.playerService.getPlayerById(id).subscribe({
      next: (player) => {
        this.playerData = player;
        this.playerForm.patchValue(player);
        this.cdRef.detectChanges();
        alert(`Jugador ${player.long_name} cargado correctamente`);
      },
      error: (err) => {
        console.error('Error al buscar jugador:', err);
        alert('No se encontró el jugador');
      }
    });
  }

  onSubmit() {
    const id = this.playerForm.value.id;
    if (!id) {
      alert('Debes ingresar un ID de jugador antes de guardar');
      return;
    }

    const updatedData = this.playerForm.value;
    this.playerService.updatePlayer(id, updatedData).subscribe({
      next: (res) => {
        alert('Jugador actualizado correctamente');
      },
      error: (err) => {
        console.error('Error al actualizar jugador:', err);
        alert('Error al actualizar el jugador');
      }
    });
  }
}
