import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allProjects, featuredProjects, projectGroups } from '../src/lib/projects.js';
import { configuration } from '../src/lib/config.js';
import { email, pricing, projectMailto, usd } from '../src/lib/services.js';
import { roles } from '../src/lib/resume.js';
test('canonical configuration ignores untrusted origins', () => {
 for(const env of [{APP_ENV:'staging'},{APP_URL:'https://example.com/subdir'},{APP_URL:'http://example.com'},{APP_URL:'https://user:password@example.com'}]) assert.throws(() => configuration(env));
 assert.equal(configuration({}).origin,'https://dunamismax.com');
});
test('portfolio inventory is structurally sound', () => {
 const anchor=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
 const ids=[...projectGroups.map(group => group.id),...allProjects.map(project => project.id)];
 assert.equal(new Set(ids).size,ids.length,'card and group anchors are unique on the page');
 for(const id of ids) assert.match(id,anchor);
 assert.equal(allProjects.length,projectGroups.reduce((sum,group) => sum+group.projects.length,0));
 assert.equal(new Set(allProjects).size,allProjects.length,'no project is listed in two groups');
 for(const group of projectGroups) {assert.ok(group.projects.length>0&&group.title.trim()&&group.summary.trim(),group.id);}
 assert.deepEqual(allProjects.filter(project => project.highlight).map(project => project.id),['ownrmm'],'the accent border is a look decision; OwnRMM is highlighted as a primary project (owner, 2026-12-11)');
 assert.equal(new Set(featuredProjects).size,featuredProjects.length);for(const project of featuredProjects) assert.ok(allProjects.includes(project),project.id+' is featured but not in a group');
 for(const project of allProjects) {
  for(const field of ['name','status','role','tagline','detail'] as const) assert.ok(project[field].trim()===project[field]&&project[field].length>0,project.id+' '+field);
  assert.ok(['active','shipped','phase-0'].includes(project.tone),project.id+' tone');
  // ProjectCard keys its each blocks on these values; a duplicate key fails the render.
  assert.ok(project.stack.length>0&&new Set(project.stack).size===project.stack.length,project.id+' stack');
  assert.equal(new Set(project.links.map(link => link.href)).size,project.links.length,project.id+' links');
  for(const link of project.links) {const url=new URL(link.href);assert.ok(url.protocol==='https:'&&!url.username&&!url.password&&!url.search&&link.label.trim().length>0,project.id+' '+link.href);}
  // A card shows its links or, failing that, a note saying why there are none.
  assert.ok(project.links.length>0?project.note===undefined:Boolean(project.note?.trim()),project.id+' needs links or a note, not both');
 }
});
test('the offer has one definition and the site description quotes it', () => {
 assert.deepEqual(pricing,{build:250,hosting:10,domainLimit:15},'the owner settled these figures (BUILD D-10, updated 2026-12-11); change them only with the owner');
 assert.equal(usd(pricing.build),'$250');
 assert.ok(configuration({}).description.includes('Websites for $250 to build and $10 a month for hosting and a domain'));
 const link=new URL(projectMailto);assert.equal(link.protocol,'mailto:');assert.equal(link.pathname,email);assert.equal(link.searchParams.get('subject'),'Project inquiry');
});
test('work history is complete and well formed', () => {
 assert.equal(roles.length,5);
 // The About page keys its each blocks on these values; a duplicate key fails the render.
 assert.equal(new Set(roles.map(role => role.dates)).size,roles.length);
 for(const role of roles) {
  for(const field of ['title','employer','place','dates'] as const) assert.ok(role[field].trim()===role[field]&&role[field].length>0,role.dates+' '+field);
  assert.match(role.dates,/^[A-Z][a-z]+ \d{4} – (?:[A-Z][a-z]+ \d{4}|Present)$/);
  assert.ok(role.points.length>0&&new Set(role.points).size===role.points.length,role.dates+' points');
 }
});
