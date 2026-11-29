import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServicioService } from '../../services/servicio.service';
import { Barbero, Servicio } from '../../services/models';
import { horarioDe, resumenHorario } from '../../services/horarios';

@Component({
  selector: 'app-servicios-catalogo',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './servicios-catalogo.html',
  styleUrl: './servicios-catalogo.css'
})
export class ServiciosCatalogoComponent implements OnInit {
  private servicioService = inject(ServicioService);

  servicios = signal<Servicio[]>([]);
  barberos = signal<Barbero[]>([]);
  cargando = signal(true);
  error = signal('');

  async ngOnInit(): Promise<void> {
    try {
      this.servicios.set(await this.servicioService.listarServicios(true));
      this.barberos.set(await this.servicioService.listarBarberos(true));
    } catch {
      this.error.set('No se pudo cargar el catálogo. Intenta de nuevo más tarde.');
    } finally {
      this.cargando.set(false);
    }
  }

  resumen(b: Barbero): string {
    return resumenHorario(horarioDe(b));
  }

  /** Servicios que realiza el barbero (todos, si no tiene una lista definida). */
  serviciosDe(b: Barbero): string {
    if (!b.serviciosIds?.length) return 'Todos los servicios';
    const nombres = b.serviciosIds
      .map((id) => this.servicios().find((s) => s.id === id)?.nombre)
      .filter((n): n is string => !!n);
    return nombres.length ? nombres.join(', ') : 'Todos los servicios';
  }

  /** Imagen de la tarjeta según el nombre del servicio (archivos en src/assets). */
  imagenDe(s: Servicio): string | null {
    const n = s.nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    if (n.includes('skin')) return 'assets/skincare.jpg';
    if (n.includes('corte') && n.includes('barba')) return 'assets/corte_barba.jpg';
    if (n.includes('barba') || n.includes('perfil')) return 'assets/perfilado.jpg';
    if (n.includes('corte')) return 'assets/corte_taurus.jpg';
    return null;
  }
}