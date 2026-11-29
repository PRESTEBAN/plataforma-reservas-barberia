import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ServicioService } from '../../services/servicio.service';
import { Barbero } from '../../services/models';
import { HORAS_MIN_CANCELACION, horarioDe, resumenHorario } from '../../services/horarios';


export const URL_MAPA = 'https://maps.app.goo.gl/Ag5JRrtE7SX2uhur6';

export const MAPA_EMBED_URL = 'https://www.google.com/maps?q=-2.8916516,-78.7764603&z=17&output=embed';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css'
})
export class NosotrosComponent implements OnInit {
  private servicioService = inject(ServicioService);
  private sanitizer = inject(DomSanitizer);

  readonly urlMapa = URL_MAPA;
  readonly horasCancelacion = HORAS_MIN_CANCELACION;
  readonly mapaEmbed: SafeResourceUrl | null = MAPA_EMBED_URL
    ? this.sanitizer.bypassSecurityTrustResourceUrl(MAPA_EMBED_URL)
    : null;

  barberos = signal<Barbero[]>([]);

  async ngOnInit(): Promise<void> {
    try {
      this.barberos.set(await this.servicioService.listarBarberos(true));
    } catch {
      this.barberos.set([]);
    }
  }

  resumen(b: Barbero): string {
    return resumenHorario(horarioDe(b));
  }
}