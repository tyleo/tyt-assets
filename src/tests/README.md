# tests

## Index

### sdf-to-vmax-tests

SDF models written in the sdfj builder's TypeScript, each beside the Voxel Max file it produced. A `.vmax` came from `vxl sdf-doc build --library materials`, `vxl sdf-doc voxelize` at the model's voxel size, `vxl node set scale --scale 1 1 1` on the root node, and `vxl vox-doc to vmax`. Each `.ts` holds its parts' poses as `rotation` options. lantern.vmax and table.vmax had their root scale set to 1 by hand instead.

**Models**:

1. birch.ts / birch.vmax: a birch on a patch of ground with rocks and mushrooms, 173 objects, voxel size 0.0125; its branches, twigs, and leaves are posed
2. island.ts / island.vmax: a sand island in water, 59 objects, voxel size 0.025; most parts are posed
3. lantern.ts / lantern.vmax: a glass lantern, one object, voxel size 0.01
4. robot.ts / robot.vmax: a robot with jointed arms and legs, 8 objects, voxel size 0.005; some limbs are posed
5. table.ts / table.vmax: a walnut side table with three sapphires in its apron, one object, voxel size 0.025
6. tavern.ts / tavern.vmax: a tavern corner with a table, chairs, a barrel, a chest, and lantern.ts's lantern, 11 objects, voxel size 0.01; one part is posed
