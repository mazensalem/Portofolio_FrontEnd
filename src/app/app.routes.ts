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
import { Single } from './dashboard/contact/single/single';
import { Edit } from './dashboard/education/edit/edit';
import { EditExperience } from './dashboard/experience/edit-experience/edit-experience';
import { EditProject } from './dashboard/projects/edit-project/edit-project';
import { EditService } from './dashboard/services/edit-service/edit-service';
import { EditSkills } from './dashboard/skills/edit-skills/edit-skills';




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
        {path: 'contact/single', component: Single},
        
        {path: 'education', component: DEducation},
        {path: 'education/edit', component: Edit},

        {path: 'experience', component: DExperience},
        {path: 'experience/edit', component: EditExperience},
        {path: 'home', redirectTo: ''},

        {path: 'projects', component: DProjects},
        {path: 'projects/edit', component: EditProject},

        {path: 'services', component: DServices},
        {path: 'services/edit', component: EditService},

        {path: 'skills', component: DSkills},
        {path: 'skills/edit', component: EditSkills}
    ]},
    {path: '**', component: Notfound}
];
