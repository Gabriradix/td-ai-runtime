"""Task registry. A task turns raw model outputs into boxes/classes/scores.

To add a task: create tasks/<name>.py with a class exposing
    name: str
    nc: int | None                              (number of classes the head produces)
    matches(outputs, metadata) -> bool          (staticmethod; outputs = session.get_outputs())
    __init__(self, args, labels, metadata, out_shape=None)
    __call__(self, outputs, letterbox) -> (boxes_xyxy_px [N,4] in sent-image pixels,
                                           cls [N] int, scores [N] float, extra: list|None)
`extra` (optional) is a per-detection list of dicts merged into each "det" entry (e.g. keypoints).
Register it in TASKS. Selection order: --task NAME, then the Ultralytics 'task' metadata key,
then the first task (in TASKS order) whose matches() accepts the output shapes.
"""
from .detect import DetectTask
from .pose import PoseTask

# order matters for shape-based fallback: pose (56 ch / kpt_shape) before the generic detect
TASKS = {PoseTask.name: PoseTask, DetectTask.name: DetectTask}


def select_task(name, session, metadata):
    if name and name != "auto":
        if name not in TASKS:
            raise ValueError(f"unknown task '{name}' (available: {', '.join(TASKS)})")
        return TASKS[name]
    meta_task = (metadata or {}).get("task")
    if meta_task:
        if meta_task in TASKS:
            return TASKS[meta_task]
        raise ValueError(f"model task '{meta_task}' is not supported yet "
                         f"(available: {', '.join(TASKS)})")
    for t in TASKS.values():
        if t.matches(session.get_outputs(), metadata):
            return t
    raise ValueError("could not infer the task from the model outputs; pass --task")
