# the hero rig in game coordinates (Y up, +z front); Forma is Z up, -Y front: forma(x,y,z) = (gx, -gz, gy)
PIV={'hips':(0,1.02,0),'torso':(0,1.07,0),'head':(0,1.67,0),'shR':(.27,1.51,0),'elR':(.27,1.20,0),'handR':(.27,.90,0),'hpR':(.1,.98,0),'knR':(.1,.50,0),'anR':(.1,.06,0)}
for k in list(PIV):
    if k.endswith('R'):x,y,z=PIV[k];PIV[k[:-1]+'L']=(-x,y,z)
