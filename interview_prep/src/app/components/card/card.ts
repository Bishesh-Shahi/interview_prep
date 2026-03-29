import { Component, Input, OnChanges, SimpleChanges, OnInit, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser'

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export class Card implements OnChanges, OnInit {
  // see how a component takes an input
  // well yes the old syntax is @Input() member: any 
  // new signal syntax is @input()
  // but the old one is good for this case
  //so its
  @Input() member:any;

  santizer = inject(DomSanitizer)

  safeUrl = this.santizer.bypassSecurityTrustUrl("https://d2k0escgkdw2ev.cloudfront.net/wallethub/images/wh2015/emails/hurdler_V31a4e2a_.png")

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes , 'onchages') // dont you see these console?
  }
  // screen shot :D
  ngOnInit() {
    console.log(this.member, 'on chagnes') // dont you see these console?
  }

  // see these consoles and see what are the results in browser

  // how about now do you see any changes
//nope
// its werid to guess I need to see whats happening :D
// can you push this into git?
//ok once you do that give th git repo url
  ///yes now go to htm and print sopme threre member.name or some thing
}

// nothing even in incognito


