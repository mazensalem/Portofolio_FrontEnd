import { Routes } from '@angular/router';
import { Frontend } from './frontend/frontend';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './frontend/home/home';
import { Contact } from './frontend/contact/contact';
import { Education } from './frontend/education/education';
import { Experience } from './frontend/experience/experience';
import { Projects } from './frontend/projects/projects';
import { Services } from './frontend/services/services';
import { Skills } from './frontend/skills/skills';

import { Home as DHome } from './dashboard/home/home';
import { Contact as DContact } from './dashboard/contact/contact';
import { Education as DEducation } from './dashboard/education/education';
import { Experience as DExperience } from './dashboard/experience/experience';
import { Projects as DProjects } from './dashboard/projects/projects';
import { Services as DServices } from './dashboard/services/services';
import { Skills as DSkills } from './dashboard/skills/skills';
import { Notfound } from './notfound/notfound';




export const routes: Routes = [
    {path: '', component: Frontend,  children: [
        {path: '', component: Home},
        {path: 'contact', component: Contact},
        {path: 'education', component: Education},
        {path: 'experience', component: Experience},
        {path: 'home', redirectTo: ''},
        {path: 'projects', component: Projects},
        {path: 'services', component: Services},
        {path: 'skills', component: Skills},
    ]},
    {path: 'admin', component: Dashboard, children: [
        {path: '', component: DHome},
        {path: 'contact', component: DContact},
        {path: 'education', component: DEducation},
        {path: 'experience', component: DExperience},
        {path: 'home', redirectTo: ''},
        {path: 'projects', component: DProjects},
        {path: 'services', component: DServices},
        {path: 'skills', component: DSkills},
    ]},
    {path: '**', component: Notfound}
];
