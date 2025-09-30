import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
plec:string=""
warzywa=false
bialko=false
Kebab=false
Kurczak=false
wiek=0
pokazparagraf=false

pokaz(){
  this.pokazparagraf=true
}
}
