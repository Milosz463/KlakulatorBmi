import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bmi',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bmi.component.html',
  styleUrl: './bmi.component.css'
})
export class BmiComponent {
  waga=0
  wzrost=0
  bmi=0
liczBmi(){
  if(this.waga>0&&this.wzrost>0){
  this.bmi=this.waga/(this.wzrost*this.wzrost)
  }else{
    alert("wpisz poprawne dane")
  }
}
}
