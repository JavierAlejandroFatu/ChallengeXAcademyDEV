import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlayerModel } from '../../core/model/player-item.model';
import { PlayersServices } from '../../core/services/players-services';

@Component({
  selector: 'app-create-player',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './create-player.html',
  styleUrl: './create-player.scss'
})
export class CreatePlayer {
  playerForm: FormGroup;
  playerData?: PlayerModel;

  constructor(
    private fb: FormBuilder,
    private playerService: PlayersServices,
    private cdRef: ChangeDetectorRef
  ) {
    this.playerForm = this.fb.group({ 
      long_name: ['', Validators.required],
      player_positions: ['', Validators.required],
      club_name: [''],
      nationality_name: [''],
      overall: ['', [Validators.required, Validators.min(1)]],
      potential: ['', [Validators.required, Validators.min(1)]],
      age: ['', [Validators.required, Validators.min(1)]],
      height_cm: [''],
      weight_kg: [''],
      skill_dribbling: [''],
      skill_curve: [''],
      skill_fk_accuracy: [''],
      skill_long_passing: [''],
      skill_ball_control: [''],
      skill_moves: ['']
    });
  }

  onSubmit() {
    let createData = { ...this.playerForm.value };

    Object.keys(createData).forEach((key) => {
      if (createData[key] === '') {
        createData[key] = null;
      }
    });

    this.playerService.createPlayer(createData).subscribe({
      next: (res) => {
        alert('Jugador creado correctamente');
        this.playerForm.reset();
      },
      error: (err) => {
        console.error('Error al crear jugador:', err);
        alert('Error al crear el jugador');
        if (err.status === 400) {
          alert('Faltan campos obligatorios: ' + err.error.message);
        } else {
          alert('Error al crear el jugador');
        }
      }
    });
  }
}

