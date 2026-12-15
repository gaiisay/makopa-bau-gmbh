import * as limits from "./20261214_130000_inquiry_limits";
import * as migration_20260916_081640_initial_rentals from './20260916_081640_initial_rentals';
import * as migration_20261214_105823_payload_396 from './20261214_105823_payload_396';
import * as migration_20261214_111458_rental_source from './20261214_111458_rental_source';

export const migrations = [
  {
    up: migration_20260916_081640_initial_rentals.up,
    down: migration_20260916_081640_initial_rentals.down,
    name: '20260916_081640_initial_rentals',
  },
  {
    up: migration_20261214_105823_payload_396.up,
    down: migration_20261214_105823_payload_396.down,
    name: '20261214_105823_payload_396',
  },
  {
    up: migration_20261214_111458_rental_source.up,
    down: migration_20261214_111458_rental_source.down,
    name: '20261214_111458_rental_source'
  },
  { ...limits, name: "20261214_130000_inquiry_limits" },
];
