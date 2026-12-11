import io
P=[("Plan","#22d3ee",[("01","Stack","and costs"),("02","Repo","and agents"),("03","Win the","comparison")],"Pick the stack, set the rules, learn what buyers ask."),
("Build","#a78bfa",[("04","Content","quality"),("05","Search","basics"),("06","Structured","data"),("07","AI","visibility"),("08","Social","previews"),("09","Accessibility",""),("10","Performance","")],""),
("Convert","#fbbf24",[("11","Forms","and email"),("12","Booking",""),("13","Payments","")],"Forms that never lose a lead, bookings and payments."),
("Protect","#34d399",[("14","Publishing","hygiene"),("15","Security","headers"),("16","Trust","files"),("17","Zone","and domain"),("18","Privacy and","compliance"),("19","Analytics","and consent"),("24","Abuse","cases")],""),
("Maintain","#94a3b8",[("20","Guardrail","tests")],"Tests that stop old mistakes from coming back."),
("Grow","#f472b6",[("21","Search","research"),("22","Backlinks","")],"A monthly search loop, and links that count."),
("Design","#fb923c",[("23","Design","")],"The craft that makes any brand look designed.")]
W=946;TW=108;TH=52;G=6;X0=132;Y0=96
H=Y0+len(P)*(TH+G)+46
F="font-family=\"-apple-system,'Segoe UI',Helvetica,Arial,sans-serif\""
o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t d" {F}>',
'<title id="t">The 23 site standards in build order</title>',
'<desc id="d">Seven phases, top to bottom: Plan (standards 01 to 03), Build (04 to 10), Convert (11 to 13), Protect (14 to 19, and 24), Maintain (20), Grow (21 and 22) and Design (23).</desc>',
'<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10141a"/><stop offset="1" stop-color="#15121c"/></linearGradient></defs>',
'<style>@media (prefers-reduced-motion:no-preference){.r{animation:in .7s cubic-bezier(.2,.7,.2,1) backwards}@keyframes in{from{opacity:0;transform:translateX(-10px)}}.tv{animation:tv 9s ease-in-out 1.6s infinite backwards}@keyframes tv{0%{transform:translateY(0);opacity:0}6%{opacity:1}94%{opacity:1}100%{transform:translateY(var(--d));opacity:0}}.pl{animation:pl 9s ease-in-out infinite backwards}@keyframes pl{0%,6%{r:6px}3%{r:8.5px}}}</style>',
f'<rect width="{W}" height="{H}" rx="16" fill="url(#bg)"/>',
f'<text x="24" y="40" font-size="13" font-weight="700" letter-spacing="2" fill="#8b93a1">SITE STANDARDS</text>',
f'<text x="24" y="70" font-size="24" font-weight="700" fill="#f3f5f7">24 standards, in the order you build a site</text>',
f'<line x1="36" y1="{Y0+TH/2}" x2="36" y2="{Y0+(len(P)-1)*(TH+G)+TH/2}" stroke="#2a303b" stroke-width="2"/>']
for r,(name,c,tiles,note) in enumerate(P):
    y=Y0+r*(TH+G)
    o.append(f'<g class="r" style="animation-delay:{0.15+r*0.12:.2f}s">')
    o.append(f'<circle class="pl" style="animation-delay:{1.6+r*1.4:.1f}s" cx="36" cy="{y+TH/2}" r="6" fill="{c}" stroke="#10141a" stroke-width="3"/>')
    o.append(f'<text x="52" y="{y+TH/2+5}" font-size="14" font-weight="700" fill="{c}">{name}</text>')
    for i,(n,a,b) in enumerate(tiles):
        x=X0+i*(TW+G)
        o.append(f'<rect x="{x}" y="{y}" width="{TW}" height="{TH}" rx="8" fill="#1a1f28" stroke="#2a303b"/><rect x="{x}" y="{y+10}" width="3" height="{TH-20}" rx="1.5" fill="{c}"/>')
        o.append(f'<text x="{x+12}" y="{y+21 if b else y+31}" font-size="12" font-weight="700" fill="{c}">{n}</text>')
        if b: o.append(f'<text x="{x+32}" y="{y+21}" font-size="12" font-weight="600" fill="#e7eaee">{a}</text><text x="{x+32}" y="{y+37}" font-size="12" font-weight="600" fill="#e7eaee">{b}</text>')
        else: o.append(f'<text x="{x+32}" y="{y+31}" font-size="12" font-weight="600" fill="#e7eaee">{a}</text>')
    if note:
        x=X0+len(tiles)*(TW+G)+10
        o.append(f'<text x="{x}" y="{y+TH/2+5}" font-size="13" fill="#9aa1ad">{note}</text>')
    o.append('</g>')
o.append(f'<circle class="tv" style="--d:{(len(P)-1)*(TH+G)}px" cx="36" cy="{Y0+TH/2}" r="3" fill="#f3f5f7" opacity="0"/>')
fy=H-20
o.append(f'<text x="24" y="{fy}" font-size="13" fill="#8b93a1">Each one: the rules with their reasons, starter files, and the commands that prove it is done.</text>')
o.append('</svg>')
io.open('assets/standards-map.svg','w',encoding='utf-8',newline='\n').write('\n'.join(o)+'\n')
print(H)
