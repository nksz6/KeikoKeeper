using System.Text.Json.Serialization;

namespace KeikoKeeper.Api.Models;

public class MaintenanceTask
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public int FrequencyInMonths { get; set; }
    public DateTime? LastCompletedDate { get; set; }

    public int AssetId { get; set; }
    
    [JsonIgnore]
    public Asset? Asset { get; set; }

    public DateTime NextDueDate 
    {
        get 
        {
            // EDGE CASE GUARD: 
            // If Frequency is 0 or negative (bad data), treat it as 1 month to prevent calculation errors.
            var safeFrequency = FrequencyInMonths > 0 ? FrequencyInMonths : 1;

            return LastCompletedDate.HasValue 
                ? LastCompletedDate.Value.AddMonths(safeFrequency) 
                : DateTime.Now; // If never done, it's due now!
        }
    }
    public int DaysRemaining => (NextDueDate.Date - DateTime.Now.Date).Days;

    public string Status
    {
        get
        {
            if (DaysRemaining < 0) return "Overdue";
            if (DaysRemaining <= 30) return "DueSoon";
            return "Good";
        }
    }
}