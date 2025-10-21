import { Component } from '@angular/core';
import { HeaderMenu } from './header-menu/header-menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MenuItem } from '../model/menu-item.model';

@Component({
  selector: 'app-header',
  imports: [
    HeaderMenu,
    RouterLink,
    RouterLinkActive,
],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  menuItems: MenuItem[] = [
    {text: "Jugadores", route:"/players"},
    {text: "Estadisticas", route:"/stats"},
    {text: "Crear Jugador", route:"/create"},
    {text: "Editar Jugador", route:"/edit"}
  ];
}
