using KeikoKeeper.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace KeikoKeeper.Api.Data;

public class DataContext : DbContext
{
    public DataContext(DbContextOptions<DataContext> options) : base(options)
    {
    }

    // These lines tell EF Core to create tables named "Assets" and "MaintenanceTasks"
    public DbSet<Asset> Assets { get; set; }
    public DbSet<MaintenanceTask> MaintenanceTasks { get; set; }
}