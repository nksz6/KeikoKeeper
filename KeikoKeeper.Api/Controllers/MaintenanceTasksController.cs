using KeikoKeeper.Api.Data;
using KeikoKeeper.Api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace KeikoKeeper.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MaintenanceTasksController : ControllerBase
{
    private readonly DataContext _context;

    public MaintenanceTasksController(DataContext context)
    {
        _context = context;
    }

    // GET: api/maintenancetasks
    [HttpGet]
    public async Task<ActionResult<IEnumerable<MaintenanceTask>>> GetTasks()
    {
        return await _context.MaintenanceTasks.ToListAsync();
    }

    // GET: api/maintenancetasks/1
    [HttpGet("{id}")]
    public async Task<ActionResult<MaintenanceTask>> GetTask(int id)
    {
        var task = await _context.MaintenanceTasks.FindAsync(id);

        if (task == null)
        {
            return NotFound();
        }
        return task;
    }

    // GET: api/maintenancetasks/byasset/1
    [HttpGet("byasset/{assetId}")]
    public async Task<ActionResult<IEnumerable<MaintenanceTask>>> GetTasksByAsset(int assetId)
    {
        return await _context.MaintenanceTasks
            .Where(t => t.AssetId == assetId)
            .ToListAsync();
    }

    // POST: api/maintenancetasks
    [HttpPost]
    public async Task<ActionResult<MaintenanceTask>> CreateTask(MaintenanceTask task)
    {
        _context.MaintenanceTasks.Add(task);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTask), new { id = task.Id }, task);
    }

    // PUT: api/maintenancetasks/1
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, MaintenanceTask task)
    {
        if (id != task.Id)
        {
            return BadRequest();
        }

        _context.Entry(task).State = EntityState.Modified;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // PUT: api/maintenancetasks/1/complete
    [HttpPut("{id}/complete")]
    public async Task<IActionResult> CompleteTask(int id)
    {
        var task = await _context.MaintenanceTasks.FindAsync(id);
        if (task == null)
        {
            return NotFound();
        }

        task.LastCompletedDate = DateTime.Now;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/maintenancetasks/1
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.MaintenanceTasks.FindAsync(id);
        if (task == null)
        {
            return NotFound();
        }

        _context.MaintenanceTasks.Remove(task);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}