import test from 'node:test';
import assert from 'node:assert/strict';
import { INTERIOR_PROJECTS, PROJECTS } from '../data/projects';
import {
  cycleProjectIndex,
  filterInteriorProjects,
  filterProjects,
  formatArea,
  validateInquiryForm,
} from './portfolio';

test('filterProjects filters by category and search query accurately', () => {
  assert.equal(filterProjects(PROJECTS, 'All', '').length, PROJECTS.length);

  const hospitality = filterProjects(PROJECTS, 'Hospitality', '');
  assert.equal(hospitality.length, 1);
  assert.equal(hospitality[0].id, 'taj-coastal-skybridge');

  const mumbai = filterProjects(PROJECTS, 'All', 'mumbai');
  assert.equal(mumbai.length, PROJECTS.length);

  const empty = filterProjects(PROJECTS, 'Residential', 'nonexistent-material');
  assert.equal(empty.length, 0);
});

test('filterInteriorProjects covers all 7 interior renders and filters by spatial group', () => {
  assert.equal(INTERIOR_PROJECTS.length, 7);
  assert.equal(filterInteriorProjects(INTERIOR_PROJECTS, 'All Spaces').length, 7);
  assert.equal(filterInteriorProjects(INTERIOR_PROJECTS, 'Lounge & Banquet').length, 3);
  assert.equal(filterInteriorProjects(INTERIOR_PROJECTS, 'Wellness & Fitness').length, 2);
  assert.equal(filterInteriorProjects(INTERIOR_PROJECTS, 'Study & Youth').length, 2);
});

test('cycleProjectIndex wraps cleanly in both directions', () => {
  assert.equal(cycleProjectIndex(0, 6, 'next'), 1);
  assert.equal(cycleProjectIndex(5, 6, 'next'), 0);
  assert.equal(cycleProjectIndex(0, 6, 'prev'), 5);
  assert.equal(cycleProjectIndex(2, 6, 'prev'), 1);
  assert.equal(cycleProjectIndex(0, 0, 'next'), -1);
});

test('formatArea formats square meters and converts to square feet', () => {
  assert.equal(formatArea(680, 'sqm'), '680 m²');
  assert.equal(formatArea(100, 'sqft'), '1,076 sq ft');
  assert.equal(formatArea(-20, 'sqm'), '0 m²');
});

test('validateInquiryForm rejects invalid or empty inputs and accepts complete briefs', () => {
  const invalid = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    typology: '',
    areaScale: '',
    brief: 'too short',
  });

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.typology);
  assert.ok(invalid.errors.brief);

  const valid = validateInquiryForm({
    name: 'Elena Vance',
    email: 'elena@ateliervance.ch',
    typology: 'Residential',
    areaScale: '500 - 2,000 m²',
    brief: 'Coastal travertine villa visualization package with twilight stills.',
  });

  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
