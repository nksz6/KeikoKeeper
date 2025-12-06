namespace KeikoKeeper.Api.Models;

public class Asset
{
    public int Id { get; set; }
    public required string Name { get; set; } // e.g., "Goodman Furnace"
    public string? Location { get; set; }     // e.g., "Basement"
    public string? Brand { get; set; }
    public string? ModelNumber { get; set; }
    public DateTime? PurchaseDate { get; set; }
    public string? Notes { get; set; }

    // Navigation Property: One Asset has many Maintenance Tasks
    // We initialize it to an empty list to avoid null reference errors
    public List<MaintenanceTask> MaintenanceTasks { get; set; } = new(); 
}